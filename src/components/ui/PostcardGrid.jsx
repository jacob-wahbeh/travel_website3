import React from 'react';
import './Postcard.css';

const PostcardGrid = ({ cards }) => {
    return (
        <div className="postcard-grid">
            {cards.map((card, index) => {
                // Generate a random slight rotation between -3deg and 3deg for organic feel
                // Use index to seed it deterministic enough for render
                const rot = (index % 2 === 0 ? 1 : -1) * (1 + (index % 3));

                return (
                    <div
                        key={index}
                        className="postcard"
                        style={{ '--rot': `${rot}deg` }}
                    >
                        <div className="postcard-image-wrapper">
                            <img src={card.image} alt={card.title} className="vintage-photo" />
                        </div>
                        <div className="postcard-caption">
                            <h3>{card.title}</h3>
                            {card.stamp && <span className="stamp-badge small postcard-stamp">{card.stamp}</span>}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default PostcardGrid;
