from PIL import Image
import os

def convert_png_to_jpg(input_path, output_path, quality=85):
    try:
        # Open the PNG image
        img = Image.open(input_path)

        # Convert to RGB if PNG has transparency
        if img.mode == 'RGBA':
            img = img.convert('RGB')

        # Save as JPG with specified quality
        img.save(output_path, 'JPEG', quality=quality)
        print(f"Converted {input_path} to {output_path}")
    except Exception as e:
        print(f"Error converting {input_path}: {e}")

def convert_all_png_to_jpg():
    # Get the current working directory
    directory_path = os.getcwd()

    # Ensure the output directory exists
    output_directory = os.path.join(directory_path, 'converted')
    os.makedirs(output_directory, exist_ok=True)

    # Iterate through all files in the directory
    for filename in os.listdir(directory_path):
        if filename.lower().endswith('.png'):
            input_path = os.path.join(directory_path, filename)
            output_path = os.path.join(output_directory, os.path.splitext(filename)[0] + '.jpg')
            convert_png_to_jpg(input_path, output_path)

if __name__ == "__main__":
    convert_all_png_to_jpg()