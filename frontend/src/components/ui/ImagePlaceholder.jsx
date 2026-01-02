// src/components/ui/ImagePlaceholder.jsx
import React from 'react';

/**
 * ImagePlaceholder Component
 * Renders an image with a fallback placeholder if the image fails to load or src is empty.
 * It can also be styled to appear "guest-mode" (e.g., greyed out) if specified.
 *
 * @param {object} props
 * @param {string} props.src - The source URL of the image.
 * @param {string} props.alt - Alt text for the image.
 * @param {string} [props.className=''] - Additional Tailwind CSS classes for the image.
 * @param {string} [props.placeholderText='Image'] - Text to display in the placeholder.
 * @param {boolean} [props.isGuestView=false] - If true, applies styling for a guest/disabled view.
 */
const ImagePlaceholder = ({ src, alt, className = '', placeholderText = 'Image', isGuestView = false }) => {
    const [imageError, setImageError] = React.useState(false);

    // Reset error state if src changes
    React.useEffect(() => {
        setImageError(false);
    }, [src]);

    const handleImageError = () => {
        setImageError(true);
    };

    // Combine the passed className with the guest view opacity
    // IMPORTANT: The `rounded-md` or `rounded-full` should come directly from `className`
    // and not be hardcoded into the fallback div, to allow flexibility.
    const combinedClasses = `${className} object-cover ${isGuestView ? 'opacity-50' : ''}`;

    if (imageError || !src) {
        // Render a basic placeholder div if image fails or src is not provided
        // Now, apply the full `combinedClasses` to the fallback div,
        // ensuring rounded corners are respected.
        return (
            <div className={`flex items-center justify-center bg-gray-200 text-gray-500 ${combinedClasses}`}>
                <span className="text-xs">{placeholderText}</span>
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            className={combinedClasses} // Apply combinedClasses to the img tag
            onError={handleImageError}
        />
    );
};

export default ImagePlaceholder;