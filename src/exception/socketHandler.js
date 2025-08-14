function socketHandler(fn, eventName = "ON_MANUAL_SOCKET_ERROR") {
	return async (io, socket, data) => {
		try {
			await fn(io, socket, data);
		} catch (error) {
			console.error("Socket Error:", error);
			socket.emit(eventName, {
				status: "failed",
				code: error.code || 500,
				msg: error.msg || error.message || "Unexpected socket error",
			});
		}
	};
}

module.exports = socketHandler;
