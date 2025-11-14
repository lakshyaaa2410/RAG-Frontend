import React, { useRef, useState, useEffect } from "react";
import axios from "axios";
import {
	userStyle,
	assistantStyle,
	baseStyle,
	enabledStyle,
	disabledStyle,
} from "./utils/customStyles";

function App() {
	const [messages, setMessages] = useState([
		{
			role: "assistant",
			message: "Hello, Ask Me Anything About Virat Kohli",
		},
	]);

	const [isLoading, setIsLoading] = useState(false);
	const inputFocus = useRef();
	const chatEndRef = useRef();
	const [userInput, setUserInput] = useState("");

	useEffect(() => {
		chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [messages]);

	async function handleMessageSend() {
		if (!userInput.trim()) return;

		setIsLoading(true);
		setMessages((prev) => [
			...prev,
			{
				role: "user",
				message: userInput.trim(),
			},
		]);

		setUserInput("");

		try {
			const response = await axios.post(
				`${import.meta.env.VITE_BACKEND_URL}/ask`,
				{
					question: userInput.trim(),
				}
			);

			const answer = response.data.answer;

			setMessages((prev) => [
				...prev,
				{
					role: "assistant",
					message: answer,
				},
			]);
		} catch (error) {
			alert(error.message);
		}

		setIsLoading(false);
		inputFocus.current?.focus();
	}

	return (
		<section className="bg-gray-100 min-h-screen flex justify-center items-center p-2 md:p-6">
			<div className="w-full h-screen md:h-[80vh] md:w-[90vw] lg:w-[50vw] bg-white shadow-xl md:rounded-xl flex flex-col overflow-hidden">
				<div className="bg-blue-600 text-white font-semibold text-lg px-5 py-4 shadow">
					Personal Assistant
				</div>

				<div className="flex-1 px-4 md:px-6 py-4 overflow-y-auto">
					{messages.map((object, index) => (
						<p
							key={index}
							className={
								object.role === "assistant"
									? assistantStyle
									: userStyle
							}
						>
							{object.message}
						</p>
					))}

					<div ref={chatEndRef}></div>
				</div>

				<div className="px-3 md:px-6 py-4 border-t bg-gray-50 flex items-center space-x-3 safe-area-bottom sticky bottom-0">
					<input
						type="text"
						placeholder="Type your message..."
						className="border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-md py-2 px-3 flex-1 transition"
						value={userInput}
						ref={inputFocus}
						onChange={(e) => setUserInput(e.target.value)}
						onKeyDown={(e) => {
							if (e.key === "Enter") {
								handleMessageSend();
							}
						}}
					/>

					<button
						onClick={handleMessageSend}
						disabled={isLoading}
						className={`${baseStyle} ${
							isLoading ? disabledStyle : enabledStyle
						}`}
					>
						{isLoading ? "Sending…" : "Send"}
					</button>
				</div>
			</div>
		</section>
	);
}

export default App;
