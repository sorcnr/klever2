from PIL import Image
import os

def convert_to_webp(directory_path, quality=80):
    files_to_convert = [
        'masonry1.png', 
        'masonry2.png', 
        'masonry3.png', 
        'masonry4.png', 
        'masonry5.jpg'
    ]
    
    for filename in files_to_convert:
        input_path = os.path.join(directory_path, filename)
        if not os.path.exists(input_path):
            print(f"Skipping {filename}: File not found.")
            continue
            
        try:
            img = Image.open(input_path)
            output_filename = os.path.splitext(filename)[0] + '.webp'
            output_path = os.path.join(directory_path, output_filename)
            
            # WebP supports alpha, so no need to convert RGBA to RGB necessarily,
            # but for consistency and since these are masonry blocks, we can save space.
            img.save(output_path, 'WEBP', quality=quality, method=6)
            
            original_size = os.path.getsize(input_path)
            new_size = os.path.getsize(output_path)
            reduction = (original_size - new_size) / original_size * 100
            
            print(f"Converted {filename} to {output_filename}")
            print(f"  Size: {original_size/1024:.1f}KB -> {new_size/1024:.1f}KB ({reduction:.1f}% reduction)")
        except Exception as e:
            print(f"Error converting {filename}: {e}")

if __name__ == "__main__":
    current_dir = os.path.dirname(os.path.abspath(__file__))
    convert_to_webp(current_dir)
