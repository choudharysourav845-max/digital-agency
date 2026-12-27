
import React from "react";
import "../../css/Home.css";
import produkciaVideo from "../../assets/produkcia-hp.mp4";

function Media() {
    return (
        <section className="media-section">

            <div className="media-video-wrapper">

                <video
                    className="media-video"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    disablePictureInPicture
                    aria-label="Creative production showreel"
                >
                    <source
                        src={produkciaVideo}
                        type="video/mp4"
                    />

                    Your browser does not support the video tag.

                </video>

            </div>

        </section>
    );
}

export default Media;
