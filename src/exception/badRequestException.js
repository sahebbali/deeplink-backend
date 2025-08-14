class BadRequestException extends Error {
	constructor(message = "Bad Request") {
		super(message);
		this.code = 400;
		this.msg = message;
		this.status = "failed";
	}
}

module.exports = BadRequestException;
