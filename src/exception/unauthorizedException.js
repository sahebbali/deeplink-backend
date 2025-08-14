class UnauthorizedException extends Error {
	constructor(message = "Unauthorized") {
		super(message);
		this.code = 401;
		this.msg = message;
		this.status = "failed";
	}
}

module.exports = UnauthorizedException;
