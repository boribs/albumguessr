import cv2
import sys
import os

SIZE = 24
# fpath = sys.argv[1]
# filename = os.path.splitext(os.path.basename(fpath))[0]
# filedir = os.path.dirname(fpath)

# img = cv2.imread(fpath)
# resized = cv2.resize(img, (SIZE, SIZE), interpolation=cv2.INTER_AREA)

# cv2.imwrite(os.path.join(filedir, filename) + '_resized.jpg', resized)

def pixelate(cover_path, pixelated_path):
    """
    Resizes an image to a SIZExSIZE image, giving the `pixelated` effect.
    Stores the resulting image in `pixelated_path`.
    """

    filename = os.path.splitext(os.path.basename(cover_path))[0]
    print(f'Pixelating {cover_path}')

    img = cv2.imread(cover_path)
    resized = cv2.resize(img, (SIZE, SIZE), interpolation=cv2.INTER_AREA)
    cv2.imwrite(os.path.join(pixelated_path, filename) + '.jpg', resized)

covers_path = sys.argv[1]
unmodified_path = os.path.join(covers_path, 'unmodified')
pixelated_path = os.path.join(covers_path, 'pixelated')
# abstract_path = os.path.join(covers_path, 'abstract')

# pixelate covers
for cover in os.listdir(unmodified_path):
    pixelate(os.path.join(unmodified_path, cover), pixelated_path)
