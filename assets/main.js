(function () {
    var root = document.documentElement;
    root.classList.add('js');

    // Apply the saved theme before first paint to avoid a flash of the wrong theme.
    try {
        var saved = localStorage.getItem('theme');
        if (saved === 'light' || saved === 'dark') {
            root.dataset.theme = saved;
        }
    } catch (e) {}

    function setupToggle() {
        var button = document.getElementById('theme-toggle');
        if (!button) {
            return;
        }

        var media = window.matchMedia('(prefers-color-scheme: dark)');

        function currentTheme() {
            return root.dataset.theme || (media.matches ? 'dark' : 'light');
        }

        function updateButton() {
            var next = currentTheme() === 'dark' ? 'light' : 'dark';
            button.textContent = next === 'dark' ? 'Dark' : 'Light';
            button.setAttribute('aria-label', 'Switch to ' + next + ' theme');
        }

        button.addEventListener('click', function () {
            var next = currentTheme() === 'dark' ? 'light' : 'dark';
            root.dataset.theme = next;
            try {
                localStorage.setItem('theme', next);
            } catch (e) {}
            updateButton();
        });

        if (media.addEventListener) {
            media.addEventListener('change', function () {
                if (!root.dataset.theme) {
                    updateButton();
                }
            });
        }

        updateButton();
    }

    function setupDrawers() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        var drawers = document.querySelectorAll('details.drawer');
        Array.prototype.forEach.call(drawers, function (details) {
            var summary = details.querySelector('summary');
            var body = details.querySelector('.drawer-body');
            if (!summary || !body) {
                return;
            }

            var animating = false;

            summary.addEventListener('click', function (event) {
                event.preventDefault();
                if (animating) {
                    return;
                }

                if (!details.open) {
                    details.open = true;
                    var targetHeight = body.scrollHeight;
                    animating = true;
                    var opening = body.animate(
                        [
                            { height: '0px', opacity: 0 },
                            { height: targetHeight + 'px', opacity: 1 }
                        ],
                        {
                            duration: 240,
                            easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)'
                        }
                    );
                    opening.onfinish = function () {
                        animating = false;
                    };
                    opening.oncancel = function () {
                        animating = false;
                    };
                } else {
                    var startHeight = body.offsetHeight;
                    animating = true;
                    var closing = body.animate(
                        [
                            { height: startHeight + 'px', opacity: 1 },
                            { height: '0px', opacity: 0 }
                        ],
                        {
                            duration: 200,
                            easing: 'cubic-bezier(0.4, 0, 0.6, 1)'
                        }
                    );
                    closing.onfinish = function () {
                        details.open = false;
                        animating = false;
                    };
                }
            });
        });
    }

    function init() {
        setupToggle();
        setupDrawers();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
