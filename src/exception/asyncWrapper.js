const asyncWrapper = (fn) => {
	return async (req, res, next) => {
		try {
			const result = await fn(req, res, next);

			if (res.headersSent) return;

			if (result?.toJSON && typeof result.toJSON === "function") {
				return res.status(result.code || 200).json(result.toJSON());
			}

			return res.status(200).json(result);
		} catch (err) {
			next(err);
		}
	};
};

module.exports = asyncWrapper;
