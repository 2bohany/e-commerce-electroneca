import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { Star, MessageSquare, Pencil } from "lucide-react";
import { UserContext } from "../Pages/User";
import Stars from "./Stars";

function StarInput({ value, onChange, size = 28 }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1" onMouseLeave={() => setHover(0)} role="radiogroup" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={value === star}
          aria-label={`${star} star${star > 1 ? "s" : ""}`}
          onMouseEnter={() => setHover(star)}
          onClick={() => onChange(star)}
          className="transition-transform hover:scale-110 cursor-pointer"
        >
          <Star
            style={{ width: size, height: size }}
            className={star <= (hover || value) ? "text-amber-400" : "text-ink-200"}
            fill="currentColor"
            strokeWidth={0}
          />
        </button>
      ))}
    </div>
  );
}

const Reviews = ({
  activeTab,
  setActiveTab,
  product,
  rating,
  comment,
  setComment,
  ratingSubmitted,
  commentSubmitted,
  handleReviewSubmit,
  setRating,
}) => {
  const [editIndex, setEditIndex] = useState(null);
  const [editedComment, setEditedComment] = useState("");
  const [editedRating, setEditedRating] = useState(0);
  const { isLoggedIn, currentUser } = useContext(UserContext);
  const username = currentUser?.username;
  const reviews = Array.isArray(product?.reviews) ? product.reviews : [];

  const handleEdit = (index) => {
    setEditIndex(index);
    setEditedComment(reviews[index].comment);
    setEditedRating(reviews[index].rating || 0);
  };

  const handleUpdate = () => {
    const updated = [...reviews];
    updated[editIndex] = {
      ...updated[editIndex],
      comment: editedComment || reviews[editIndex].comment,
      rating: editedRating,
    };
    product.reviews = updated;
    setEditIndex(null);
  };

  const tabs = [
    { id: "description", label: "Description" },
    { id: "reviews", label: `Reviews (${product?.rating?.count ?? 0})` },
  ];

  return (
    <div>
      <div className="flex gap-6 border-b border-ink-100" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={activeTab === t.id}
            onClick={() => setActiveTab(t.id)}
            className={`-mb-px border-b-2 px-1 pb-3 text-sm font-semibold transition cursor-pointer ${
              activeTab === t.id
                ? "border-brand-600 text-ink-900"
                : "border-transparent text-ink-400 hover:text-ink-700"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === "description" && (
        <div className="max-w-3xl py-8">
          <h3 className="text-lg font-semibold text-ink-900">About this product</h3>
          <p className="mt-3 leading-7 text-ink-600">
            {product?.description || "No description available."}
          </p>
        </div>
      )}

      {activeTab === "reviews" && (
        <div className="grid gap-10 py-8 lg:grid-cols-[280px_1fr]">
          {/* Summary */}
          <div className="h-fit rounded-2xl border border-ink-100 bg-white p-6">
            <p className="text-5xl font-extrabold tracking-tight text-ink-900">
              {product?.rating?.rate ?? "–"}
            </p>
            <Stars value={product?.rating?.rate} size={18} className="mt-2" />
            <p className="mt-2 text-sm text-ink-400">
              Based on {product?.rating?.count ?? 0} reviews
            </p>
          </div>

          <div>
            {reviews.length === 0 ? (
              <div className="flex items-center gap-3 rounded-2xl border border-dashed border-ink-200 p-5 text-sm text-ink-500">
                <MessageSquare className="h-5 w-5 text-ink-300" />
                No written reviews yet. Be the first to share your thoughts.
              </div>
            ) : (
              <ul className="divide-y divide-ink-100">
                {reviews.map((review, index) => (
                  <li key={index} className="py-5 first:pt-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-xs font-bold uppercase text-brand-700">
                          {(username || "U").slice(0, 2)}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-ink-900">{username || "Customer"}</p>
                          {review.rating ? <Stars value={review.rating} size={13} /> : null}
                        </div>
                      </div>
                      {isLoggedIn && editIndex !== index && (
                        <button
                          onClick={() => handleEdit(index)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-ink-400 hover:text-brand-600 cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </button>
                      )}
                    </div>

                    {editIndex === index ? (
                      <div className="mt-4 space-y-3">
                        <StarInput value={editedRating} onChange={setEditedRating} size={22} />
                        <textarea
                          className="field min-h-24"
                          value={editedComment}
                          onChange={(e) => setEditedComment(e.target.value)}
                        />
                        <div className="flex gap-2">
                          <button className="btn-brand py-2" onClick={handleUpdate}>Save changes</button>
                          <button className="btn-line py-2" onClick={() => setEditIndex(null)}>Cancel</button>
                        </div>
                      </div>
                    ) : (
                      review.comment && <p className="mt-3 leading-7 text-ink-600">{review.comment}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 rounded-2xl border border-ink-100 bg-white p-6">
              <h4 className="font-semibold text-ink-900">Write a review</h4>
              {!isLoggedIn ? (
                <p className="mt-2 text-sm text-ink-500">
                  Please{" "}
                  <Link to="/login" className="font-semibold text-brand-600 hover:underline">
                    sign in
                  </Link>{" "}
                  to leave a review.
                </p>
              ) : ratingSubmitted && commentSubmitted ? (
                <p className="mt-2 text-sm text-emerald-600">Thanks — your review has been submitted.</p>
              ) : (
                <form onSubmit={handleReviewSubmit} className="mt-4 space-y-5">
                  {!ratingSubmitted && (
                    <div>
                      <span className="field-label">Your rating</span>
                      <StarInput value={rating} onChange={setRating} />
                    </div>
                  )}
                  {!commentSubmitted && (
                    <div>
                      <label htmlFor="review" className="field-label">Your review</label>
                      <textarea
                        id="review"
                        className="field"
                        rows={4}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="What did you like or dislike? How are you using it?"
                        maxLength={500}
                      />
                      <p className="mt-1 text-right text-xs text-ink-300">{comment.length}/500</p>
                    </div>
                  )}
                  <button
                    className="btn-brand"
                    type="submit"
                    disabled={ratingSubmitted ? comment.trim() === "" : rating === 0 && comment.trim() === ""}
                  >
                    Submit review
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reviews;
