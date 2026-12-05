(() => {
  const viewport = document.documentElement.clientWidth;
  const body = document.body;
  const width = Math.max(document.documentElement.scrollWidth, body.scrollWidth);
  const failedImages = Array.from(document.images)
    .filter(image => image.currentSrc && image.complete && image.naturalWidth === 0)
    .map(image => ({ element: image, source: image.currentSrc }));

  const overflowCandidates = [];
  if (width > viewport + 1) {
    for (const element of body.querySelectorAll("*")) {
      const box = element.getBoundingClientRect();
      if (box.width && box.height && (box.right > viewport + 1 || box.left < -1)) {
        overflowCandidates.push(element);
      }
    }
  }

  return { viewport, documentWidth: width, failedImages, overflowCandidates };
})()
