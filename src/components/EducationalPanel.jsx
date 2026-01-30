import React from 'react';

const EducationalPanel = ({ mode }) => {
    return (
        <div className="panel" style={{ marginTop: '1rem' }}>
            <h2>Explanation</h2>

            {mode === 'none' && (
                <p>
                    <strong>None Mode:</strong> Every keystroke triggers the function immediately.
                    This is the default behavior without any rate limiting.
                    <br />
                    <em>Try typing fast and watch the "Executed" count match "Raw" count perfectly.</em>
                </p>
            )}

            {mode === 'debounce' && (
                <div data-testid="debounce-explanation">
                    <h3>Debounce</h3>
                    <p>
                        <strong>Debouncing</strong> enforces that a function not be called again until a certain amount of time has passed without it being called.
                        For example, "execute this function only if 100 milliseconds have passed without it being called."
                    </p>
                    <p>
                        <em>Usage:</em> Search bars, auto-saving.
                    </p>
                </div>
            )}

            {mode === 'throttle' && (
                <div data-testid="throttle-explanation">
                    <h3>Throttle</h3>
                    <p>
                        <strong>Throttling</strong> enforces a maximum number of times a function can be called over a period of time.
                        For example, "execute this function at most once every 100 milliseconds."
                    </p>
                    <p>
                        <em>Usage:</em> Resize, scroll events, gaming inputs.
                    </p>
                </div>
            )}
        </div>
    );
};

export default EducationalPanel;
