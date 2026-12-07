import type { ButtonHTMLAttributes } from "react";
import "./Button.css";

/** Penpot `Variant` property of the Button component: "Default" or "Primary". */
export type ButtonVariant = "default" | "primary";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /** Penpot `Variant` property. Defaults to "default". */
    variant?: ButtonVariant;
    /** Penpot `State=Selected`. Disabled buttons ignore it. */
    selected?: boolean;
}

export function Button({
    variant = "default",
    selected = false,
    className,
    children,
    ...rest
}: ButtonProps) {
    const classes = [
        "twpx-btn",
        variant !== "default" ? `twpx-btn--${variant}` : undefined,
        className,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <button
            type="button"
            className={classes}
            aria-pressed={selected || undefined}
            {...rest}
        >
            {children}
        </button>
    );
}
