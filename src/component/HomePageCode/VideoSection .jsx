
import React from "react";
import "../../css/Home.css";

// Shaka PNG Image
import shakaImage from "../../assets/shaka.png";
import backstageVideo from "../../assets/HP-backstage.mp4";

function VideoSection() {
    return (
        <section className="video-section">

            {/* Background Video */}
            <video
                className="video-background"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
            >
                <source
                    src={backstageVideo}
                    type="video/mp4"
                />

                Your browser does not support video.
            </video>

            {/* Shaka Animation */}
            <div className="shaka-animation">

                <img
                    src={shakaImage}
                    alt="Shaka Rabbit"
                    className="shaka-image"
                />

            </div>

        </section>
    );
}

export default VideoSection;
