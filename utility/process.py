import cv2
import sys
import os

def pixelate(cover_path: str, pixelated_path: str, size: int):
    """
    Resizes an image to a SIZExSIZE image, giving the `pixelated` effect.
    Stores the resulting image in `pixelated_path`.
    """

    filename = os.path.splitext(os.path.basename(cover_path))[0]
    out_path = os.path.join(pixelated_path, filename) + '.jpg'

    if os.path.exists(out_path):
        print(f'Skipping {cover_path}')
        return

    print(f'Pixelating {cover_path}')

    img = cv2.imread(cover_path)
    resized = cv2.resize(img, (size, size), interpolation=cv2.INTER_AREA)
    cv2.imwrite(out_path, resized)

if __name__ == '__main__':
    covers_path = sys.argv[1]
    unmodified_path = os.path.join(covers_path, 'unmodified')
    pixelated_path = os.path.join(covers_path, 'pixelated')
    # abstract_path = os.path.join(covers_path, 'abstract')

    for cover in os.listdir(unmodified_path):
        pixelate(os.path.join(unmodified_path, cover), pixelated_path, 24)
