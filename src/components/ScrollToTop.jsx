import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

function ScrollToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
        if (window.scrollY > 400) {
            setVisible(true);
        } else {
            setVisible(false);
        }
    };

    window.addEventListener("scroll", toggleVisibility);

    return () =>
        window.removeEventListener(
            "scroll",
            toggleVisibility
        );
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
        top: 0,
        behavior: "smooth",
        });
    };

    return (
        visible && (
        <button
            onClick={scrollToTop}
            className="
            fixed
            bottom-8
            right-8
            z-50
            bg-cyan-500
            text-black
            p-4
            rounded-full
            shadow-[0_0_20px_rgba(0,255,255,0.5)]
            hover:scale-110
            transition-all
            duration-300
            "
        >
            <FaArrowUp />
        </button>
        )
    );
}

export default ScrollToTop;