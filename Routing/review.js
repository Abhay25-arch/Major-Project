const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utensil/wrapAsync.js");
const ExpressError = require("../utensil/ExpressError.js");

// Corrected paths to models
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");

// Middleware imports
const { validateReview, isLoggedIn, isReviewAuthor } = require("../middleware.js");

// Controller
const reviewController = require("../init/controllers/review.js");

// Delete Review Route
router.delete(
    "/:reviewId",
    isLoggedIn,
    isReviewAuthor,
    wrapAsync(reviewController.destroyReview)
);

// Post Review Route
router.post(
    "/",
    isLoggedIn,
    validateReview,
    wrapAsync(reviewController.createReview)
);

module.exports = router;
