import React from "react";

interface ButtonProps {
	children: React.ReactNode;
	variant?: "primary" | "secondary";
}

export const Button: React.FC<ButtonProps> = ({
	children,
  variant = "primary",
}) => {
	return (
		<button
			className={`px-4 py-2 rounded ${
				variant === "primary"
					? "bg-blue-500 text-white"
					: "bg-gray-200 text-gray-800"
			}`}>
			{children}
		</button>
	);
};
