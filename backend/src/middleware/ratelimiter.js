import ratelimit from 'express-rate-limit'

const limiter = ratelimit({
    windowMs: 1 * 60 * 1000,
    max: 15,
    message: { error: "Wait hold on, you're making so many request at the same time please slow down"}
})

export default limiter