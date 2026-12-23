"""Split a painting into base.webp (leaves repainted out) + canopy.webp (leaves with alpha).
pip install opencv-python-headless numpy
python make_layers.py desktop public-layers/hero-landscape.webp public-layers
python make_layers.py mobile  public-layers/mobile-hero-cover.webp public-layers
"""
import sys, cv2, numpy as np

# ROI as fractions of the image: x0, y0, x1, y1
ROI = {"desktop": (0.49, 0.05, 1.0, 0.45), "mobile": (0.34, 0.0, 1.0, 0.44)}
# (min saturation, min blue-minus-red, min brightness). The mobile painting has blue-tinted
# bark, so it needs a brightness floor to keep the trunk out of the moving layer.
KEY = {"desktop": (85, 55, 0), "mobile": (110, 80, 135)}

kind, src, out = sys.argv[1], sys.argv[2], sys.argv[3]
img = cv2.imread(src)
h, w = img.shape[:2]
hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
b, g, r = [c.astype(np.int16) for c in cv2.split(img)]
sat, br, val = KEY[kind]
leaf = ((hsv[..., 0] >= 98) & (hsv[..., 0] <= 135) & (hsv[..., 1] > sat) & (b - r > br) & (hsv[..., 2] >= val)).astype(np.uint8)
x0, y0, x1, y1 = ROI[kind]
roi = np.zeros_like(leaf)
roi[int(h * y0):int(h * y1), int(w * x0):int(w * x1)] = 1
leaf *= roi
soft = cv2.GaussianBlur(cv2.dilate(leaf, np.ones((3, 3), np.uint8)) * 255, (3, 3), 0)
hole = cv2.dilate(leaf, np.ones((5, 5), np.uint8)) * 255
sky = ((hole == 0) & (hsv[..., 2] > 185)).astype(np.float32)
# Coarse-to-fine fill: wide blurs cover big holes (no black patches), tight blurs keep local colour.
fill = np.full(img.shape, img[sky > 0].mean(axis=0), np.float32)
for base_sigma in (160, 80, 28):
    sigma = base_sigma * w / 1536
    num = cv2.GaussianBlur(img.astype(np.float32) * sky[..., None], (0, 0), sigma)
    den = cv2.GaussianBlur(sky, (0, 0), sigma)[..., None]
    trust = np.clip(den / 0.05, 0, 1)
    fill = fill * (1 - trust) + (num / np.maximum(den, 1e-4)) * trust
a = cv2.GaussianBlur(hole.astype(np.float32) / 255, (0, 0), 1.2)[..., None]
base = (img * (1 - a) + fill * a).astype(np.uint8)
cv2.imwrite(f"{out}/{kind}-base.webp", base, [cv2.IMWRITE_WEBP_QUALITY, 90])
cv2.imwrite(f"{out}/{kind}-canopy.webp", np.dstack([img, soft]), [cv2.IMWRITE_WEBP_QUALITY, 92])
print(kind, f"canopy = {100 * leaf.sum() / (w * h):.1f}% of the painting")
