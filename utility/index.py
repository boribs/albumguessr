import sys
import os
import json

if __name__ == "__main__":
    cover_path = sys.argv[1]
    covers = []

    for filename in os.listdir(os.path.join(cover_path, 'pixelated')):
        covers.append({"filename" : filename, "name" : "name"})

    with open(os.path.join(cover_path, 'covers.json'), 'w') as f:
        json.dump(covers, f, indent=2)
