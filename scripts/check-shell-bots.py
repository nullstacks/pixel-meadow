"""Check a working shell-bot page. Usage: python check-shell-bots.py [URL]"""

import argparse
from math import isclose
from pathlib import Path

from playwright.sync_api import sync_playwright


def geometry(node):
    return node.evaluate("""el => {
      const {x, y, width, height} = el.getBoundingClientRect();
      return [x, y, width, height];
    }""")


def matches(first, second):
    return all(isclose(a, b, abs_tol=0.25) for a, b in zip(first, second))


def verify_pose(page, sprite, keyboard=False):
    body = sprite.locator("[data-body]")
    button = sprite.get_by_role("button")
    button.scroll_into_view_if_needed()
    button.focus()
    resting = geometry(body)
    if keyboard:
        button.press("Space")
    else:
        button.click()
    page.wait_for_timeout(220)
    moving = geometry(body)
    assert not matches(resting, moving), "Activation left the visible silhouette stationary"
    page.wait_for_timeout(950)
    assert matches(resting, geometry(body)), "Sprite did not settle back into place"
    return tuple(round(value / size, 1) for value, size in zip(moving[2:], resting[2:]))


def check_desktop(browser, url):
    page = browser.new_page(viewport={"width": 1200, "height": 850}, reduced_motion="no-preference")
    page.goto(url)
    hero = page.locator("shell-sprite").first
    button = hero.get_by_role("button")
    button.wait_for()
    button.scroll_into_view_if_needed()
    box = button.bounding_box()
    x, y = box["x"] + box["width"] / 2, box["y"] + box["height"] / 2
    # Probe on one side of the heading boundary so pointerenter cannot
    # trigger its intentional body wobble between the two gaze readings.
    heading = hero.locator("xpath=ancestor::*[self::h1 or self::h2][1]")
    if heading.count():
        probe_y = heading.evaluate("""(el, [x, y]) => {
          for (const offset of [0, -70, 70, -140, 140, -240, 240]) {
            const row = y + offset;
            const left = document.elementFromPoint(x - 70, row);
            const right = document.elementFromPoint(x + 70, row);
            if (left && right && el.contains(left) === el.contains(right)) return row;
          }
          return null;
        }""", [x, y])
        assert probe_y is not None, "No visible gaze sample pair clear of the heading boundary"
        y = probe_y
    eyes = hero.locator("[data-eyes]")
    body = hero.locator("[data-body]")
    page.mouse.move(x - 70, y)
    page.wait_for_timeout(2000)  # Let the one-shot greeting and heading hover settle.
    left = geometry(eyes)
    resting = geometry(body)
    page.mouse.move(x + 70, y)
    page.wait_for_timeout(100)
    assert geometry(eyes)[0] > left[0] + .5, "Eyes did not move toward the pointer"
    assert matches(resting, geometry(body)), "Gaze shifted the whole sprite"
    profiles = set()
    for species in ["pulse", "tuck", "tip"]:
        sprite = page.locator(f'shell-sprite[species="{species}"]').first
        profiles.add(verify_pose(page, sprite, keyboard=True))
    assert len(profiles) == 3, "The three species showed indistinguishable body poses"
    verify_pose(page, hero)
    page.close()


def check_touch(browser, url):
    page = browser.new_page(viewport={"width": 390, "height": 844}, has_touch=True,
                            is_mobile=True, reduced_motion="reduce")
    page.goto(url)
    hero = page.locator("shell-sprite").first
    button = hero.get_by_role("button")
    button.wait_for()
    button.scroll_into_view_if_needed()
    body = hero.locator("[data-body]")
    eyes = hero.locator("[data-eyes]")
    resting_body, resting_eyes = geometry(body), geometry(eyes)
    button.tap()
    page.wait_for_timeout(120)
    assert matches(resting_body, geometry(body)), "Body moved during reduced motion"
    assert geometry(eyes)[3] < resting_eyes[3], "Touch did not change the face"
    page.wait_for_timeout(730)
    assert matches(resting_eyes, geometry(eyes)), "Eye expression did not clear"
    page.close()


def check_example_page(browser, url):
    page = browser.new_page(viewport={"width": 320, "height": 760}, has_touch=True,
                            is_mobile=True, reduced_motion="no-preference")
    page.goto(url)
    picker = page.locator(".release-picker")
    summary = picker.locator("summary")
    for opened in [False, True]:
        if opened:
            summary.tap()
            bounds = page.locator(".release-list").bounding_box()
            assert 0 <= bounds["x"] and bounds["x"] + bounds["width"] <= 320
        assert page.evaluate("document.documentElement.scrollWidth <= 321"), "Menu widened the page"
    page.keyboard.press("Escape")
    assert not picker.evaluate("el => el.open") and summary.evaluate("el => el === document.activeElement")
    spiral = page.locator('[species="tuck"]')
    fan = page.locator('[species="tip"]')
    spiral.get_by_role("button").scroll_into_view_if_needed()
    page.wait_for_timeout(100)
    body = spiral.locator("[data-body]")
    friend_body = fan.locator("[data-body]")
    eyes = fan.locator("[data-eyes]")
    resting, neighbor, centered = geometry(body), geometry(friend_body), geometry(eyes)
    spiral.get_by_role("button").tap()
    page.wait_for_timeout(260)
    assert not matches(resting, geometry(body)), "Normal touch left the spiral stationary"
    page.wait_for_timeout(350)
    assert geometry(eyes)[0] < centered[0] - .5, "Fan did not glance toward the spiral"
    assert matches(neighbor, geometry(friend_body)), "Neighbor body moved during glance"
    page.wait_for_timeout(1000)
    assert matches(resting, geometry(body)) and matches(centered, geometry(eyes))
    page.close()
    plain = browser.new_page(java_script_enabled=False, viewport={"width": 320, "height": 760})
    plain.goto(url)
    assert plain.locator("shell-sprite svg:visible").count() == 3
    feature = plain.locator("#feature")
    feature.scroll_into_view_if_needed()
    assert feature.is_visible() and feature.evaluate("el => getComputedStyle(el).opacity === '1'")
    plain.locator(".release-picker summary").click()
    assert plain.locator(".release-list a").last.is_visible()
    plain.close()


if __name__ == "__main__":
    default = Path(__file__).resolve().parents[1] / "assets" / "shell-bots" / "index.html"
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", nargs="?", default=default.as_uri())
    with sync_playwright() as driver:
        target = parser.parse_args().url
        browser = driver.chromium.launch()
        check_desktop(browser, target)
        check_touch(browser, target)
        if target == default.as_uri():
            check_example_page(browser, target)
        browser.close()
    print("Passed pointer gaze, three species activations, recovery, keyboard and reduced-motion touch.")
