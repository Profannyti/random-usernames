"use client";

import { useState } from "react";
import { joyful, type JoyfulCategory } from "joyful";

const categories: JoyfulCategory[] = [
  "adjective",
  "animal",
  "architecture",
  "art",
  "city",
  "color",
  "emotion",
  "fashion",
  "food",
  "history",
  "literature",
  "music",
  "mythology",
  "nature",
  "profession",
  "science",
  "space",
  "sport",
  "transportation",
];

export default function Home() {
  const [selectedCategories, setSelectedCategories] = useState<
    JoyfulCategory[]
  >(["adjective", "animal"]);
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  function toggleCategory(category: JoyfulCategory) {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((selected) => selected !== category)
        : [...current, category],
    );
  }

  function generateUsername() {
    setError("");

    try {
      const nextUsername = joyful({
        pattern:
          selectedCategories.length > 0 ? selectedCategories : undefined,
      });

      setUsername(nextUsername);
    } catch (caughtError) {
      const message =
        caughtError instanceof Error
          ? caughtError.message
          : "Something went wrong. Please try again.";

      setUsername("");
      setError(message);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f6f1] px-5 py-12 text-[#171717]">
      <section className="w-full max-w-2xl">
        <div className="mx-auto flex flex-col items-center gap-8 text-center">
          <div>
            <h1 className="text-4xl font-normal tracking-tight sm:text-5xl">
              joyful names
            </h1>
            <p className="mt-4 max-w-md text-base leading-7 text-[#555]">
              Pick at least two categories. Generate a quiet, safe username.
            </p>
          </div>

          <div className="w-full">
            <input
              aria-label="Generated username"
              className="w-full border-0 border-b border-[#171717] bg-transparent px-2 py-4 text-center text-2xl outline-none placeholder:text-[#999]"
              placeholder="happy-dolphin"
              readOnly
              value={username}
            />
            {error ? (
              <p className="mt-3 text-sm text-red-700" role="alert">
                {error}
              </p>
            ) : null}
          </div>

          <div
            aria-label="Username categories"
            className="flex flex-wrap justify-center gap-2"
          >
            {categories.map((category) => {
              const isSelected = selectedCategories.includes(category);

              return (
                <button
                  aria-pressed={isSelected}
                  className={`border px-3 py-1.5 text-sm lowercase transition ${
                    isSelected
                      ? "border-[#171717] bg-[#171717] text-[#f7f6f1]"
                      : "border-[#d6d2c8] bg-transparent text-[#555] hover:border-[#171717] hover:text-[#171717]"
                  }`}
                  key={category}
                  onClick={() => toggleCategory(category)}
                  type="button"
                >
                  {category}
                </button>
              );
            })}
          </div>

          <button
            className="border border-[#171717] px-6 py-3 text-sm lowercase transition hover:bg-[#171717] hover:text-[#f7f6f1]"
            onClick={generateUsername}
            type="button"
          >
            generate
          </button>

          <p className="text-sm text-[#777]">
            {selectedCategories.length > 0
              ? selectedCategories.join(" / ")
              : "default joyful pattern"}
          </p>
        </div>
      </section>
    </main>
  );
}
