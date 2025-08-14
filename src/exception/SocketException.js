class SocketException extends Error {
	constructor(message = "Socket Error", code = 400) {
		super(message);
		this.name = "SocketException";
		this.code = code;
		this.status = "failed";
		this.msg = message;
	}
}

module.exports = SocketException;
