import React from 'react';
import ImagePlaceholder from '../ui/ImagePlaceholder';
import shareIcon from '../../assets/icons/share.png';
import leftIcon from '../../assets/icons/caretLeft.png';

const StoreHeader = ({
    bannerImageUrl,
    profilePictureUrl,
    isModalOpen, // New prop to control button visibility
    handleGoBack,
    handleShare,
}) => {
    return (
        <div className={`w-full h-[200px] bg-gray-200 mb-6 relative rounded-2xl `}>
            <ImagePlaceholder
                src={bannerImageUrl}
                alt="Store Banner"
                className="w-full h-full rounded-2xl object-cover"
                placeholderText="Store Banner"
            />

            {/* Back Icon - Now controlled by isModalOpen */}
            {isModalOpen && (
                <div className="absolute top-4 left-4">
                    <button
                        onClick={handleGoBack}
                        className="p-2 rounded-full bg-black bg-opacity-70 text-white hover:bg-opacity-90 transition-colors shadow-md"
                    >
                        <img src={leftIcon} alt="Back" className="w-6 h-6" />
                    </button>
                </div>
            )}

            {/* Share Icon - Now controlled by isModalOpen */}
            {isModalOpen && (
                <div className="absolute top-4 right-4">
                    <button
                        onClick={handleShare}
                        className="p-2 rounded-full bg-black bg-opacity-60 text-white hover:bg-opacity-90 transition-colors shadow-md"
                    >
                        <img src={shareIcon} alt="Share" className="w-6 h-6" />
                    </button>
                </div>
            )}

            <ImagePlaceholder
                src={profilePictureUrl}
                alt="Profile Picture"
                className="w-20 h-20 rounded-full object-cover border-4 border-white absolute left-6 -bottom-10 shadow-lg"
                placeholderText="Profile"
            />
        </div>
    );
};

export default StoreHeader;