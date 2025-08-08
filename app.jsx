import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useState, useEffect, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { WebsimSocket, useQuery } from "@websim/use-query";
import { motion, AnimatePresence } from "framer-motion";
const room = new WebsimSocket();
const FATE_COLLECTION = "fate_threads_v1";
const generateFate = async (user) => {
  const completion = await websim.chat.completions.create({
    messages: [
      {
        role: "system",
        content: `You are a mystical oracle, a weaver of fate, inspired by the Moirai of Greek Mythology. You perceive the threads of destiny that emanate from mortals. A user's journey begins on their join date. Based on their essence (username and join date), you must prophesize three potential future paths or significant events for them. These predictions should be evocative, metaphorical, and slightly ambiguous, like a true prophecy.

Respond directly with JSON, following this JSON schema, and no other text.
{
  "predictions": [
    { "title": "The Path of...", "description": "A short, poetic prophecy about this path.", "color": "#hexcode" },
    { "title": "The Path of...", "description": "A short, poetic prophecy about this path.", "color": "#hexcode" },
    { "title": "The Path of...", "description": "A short, poetic prophecy about this path.", "color": "#hexcode" }
  ]
}`
      },
      {
        role: "user",
        content: `My name is ${user.username}. My journey began on ${new Date(user.created_at).toLocaleDateString()}. Weave my fate.`
      }
    ],
    json: true
  });
  try {
    return JSON.parse(completion.content);
  } catch (e) {
    console.error("Failed to parse AI response:", e);
    return {
      predictions: [
        { title: "The Path of Echoes", description: "A future where past deeds ripple through time, shaping the days to come.", color: "#c0c0c0" },
        { title: "The Path of Embers", description: "From the smallest spark, a great flame of creation or destruction may arise.", color: "#ff8c00" },
        { title: "The Path of Stars", description: "A destiny intertwined with the cosmos, seeking knowledge in the vast, silent dark.", color: "#add8e6" }
      ]
    };
  }
};
const FateThread = ({ fate }) => {
  const { origin_date, predictions, username } = fate;
  const originDate = new Date(origin_date);
  return /* @__PURE__ */ jsxDEV(
    motion.div,
    {
      className: "w-full h-full flex flex-col items-center justify-center p-8",
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 1.5 },
      children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-center mb-12", children: [
          /* @__PURE__ */ jsxDEV("h1", { className: "text-4xl font-bold text-gray-200", children: [
            "The Thread of ",
            username
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 60,
            columnNumber: 17
          }),
          /* @__PURE__ */ jsxDEV("p", { className: "text-lg text-gray-400", children: [
            "Woven from the moment of inception: ",
            originDate.toLocaleDateString()
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 61,
            columnNumber: 17
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 59,
          columnNumber: 13
        }),
        /* @__PURE__ */ jsxDEV("div", { className: "relative w-full max-w-4xl flex items-center justify-center", style: { height: "400px" }, children: [
          /* @__PURE__ */ jsxDEV(
            motion.div,
            {
              className: "absolute bottom-0 left-1/2 w-1 bg-gray-400 origin-bottom",
              initial: { scaleY: 0 },
              animate: { scaleY: 1 },
              transition: { duration: 2, ease: "easeOut" },
              style: { height: "200px" }
            },
            void 0,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 66,
              columnNumber: 17
            }
          ),
          /* @__PURE__ */ jsxDEV("div", { className: "absolute", style: { top: "0", left: "50%", transform: "translateX(-50%)" }, children: predictions.map((p, index) => {
            const angle = (index - 1) * 60;
            return /* @__PURE__ */ jsxDEV(
              motion.div,
              {
                className: "absolute origin-bottom-center",
                initial: { opacity: 0, y: 200 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 1, delay: 1.5 + index * 0.3 },
                style: { transform: `rotate(${angle}deg)`, top: "-200px" },
                children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "w-0.5 h-[200px]", style: { background: p.color || "#ffffff" } }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 87,
                    columnNumber: 33
                  }),
                  /* @__PURE__ */ jsxDEV(
                    "div",
                    {
                      className: "absolute top-0 left-1/2 p-4 rounded-lg shadow-lg bg-gray-900 bg-opacity-70 backdrop-blur-sm w-64 border",
                      style: { transform: `translateX(-50%) rotate(${-angle}deg)`, borderColor: p.color || "#ffffff" },
                      children: [
                        /* @__PURE__ */ jsxDEV("h3", { className: "font-bold text-lg", style: { color: p.color || "#ffffff" }, children: p.title }, void 0, false, {
                          fileName: "<stdin>",
                          lineNumber: 92,
                          columnNumber: 37
                        }),
                        /* @__PURE__ */ jsxDEV("p", { className: "text-sm text-gray-300", children: p.description }, void 0, false, {
                          fileName: "<stdin>",
                          lineNumber: 93,
                          columnNumber: 37
                        })
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "<stdin>",
                      lineNumber: 88,
                      columnNumber: 33
                    }
                  )
                ]
              },
              index,
              true,
              {
                fileName: "<stdin>",
                lineNumber: 79,
                columnNumber: 29
              }
            );
          }) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 75,
            columnNumber: 17
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 64,
          columnNumber: 13
        })
      ]
    },
    void 0,
    true,
    {
      fileName: "<stdin>",
      lineNumber: 53,
      columnNumber: 9
    }
  );
};
function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user = await window.websim.getCurrentUser();
        if (user) {
          const fullUserDetails = await window.websim.getUser(user.id);
          setCurrentUser(fullUserDetails);
        }
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };
    fetchUser();
  }, []);
  const { data: fateThread, loading: fateLoading } = useQuery(
    currentUser ? room.collection(FATE_COLLECTION).filter({ id: currentUser.id }) : null
  );
  useEffect(() => {
    if (currentUser && !fateLoading && fateThread && fateThread.length === 0) {
      const createFate = async () => {
        console.log("No fate found, weaving a new thread...");
        const newFate = await generateFate(currentUser);
        await room.collection(FATE_COLLECTION).upsert({
          id: currentUser.id,
          user_id: currentUser.id,
          username: currentUser.username,
          origin_date: currentUser.created_at,
          predictions: newFate.predictions
        });
        console.log("New fate woven and saved.");
      };
      createFate();
    }
    if (currentUser) {
      setIsLoading(fateLoading);
    }
  }, [currentUser, fateThread, fateLoading]);
  const displayedFate = fateThread && fateThread.length > 0 ? fateThread[0] : null;
  return /* @__PURE__ */ jsxDEV("div", { className: "w-full h-full", children: [
    /* @__PURE__ */ jsxDEV(AnimatePresence, { children: isLoading && /* @__PURE__ */ jsxDEV(
      motion.div,
      {
        className: "absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50 z-50",
        exit: { opacity: 0 },
        children: [
          /* @__PURE__ */ jsxDEV("div", { className: "text-2xl text-white", children: "The Fates are weaving your destiny..." }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 162,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "w-16 h-16 border-4 border-dashed rounded-full animate-spin border-violet-400 mt-4" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 163,
            columnNumber: 15
          }, this)
        ]
      },
      "loader",
      true,
      {
        fileName: "<stdin>",
        lineNumber: 157,
        columnNumber: 13
      },
      this
    ) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 155,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(AnimatePresence, { children: displayedFate && /* @__PURE__ */ jsxDEV(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, children: /* @__PURE__ */ jsxDEV(FateThread, { fate: displayedFate }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 170,
      columnNumber: 13
    }, this) }, "fate", false, {
      fileName: "<stdin>",
      lineNumber: 169,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 167,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 154,
    columnNumber: 5
  }, this);
}
const root = createRoot(document.getElementById("root"));
root.render(/* @__PURE__ */ jsxDEV(App, {}, void 0, false, {
  fileName: "<stdin>",
  lineNumber: 179,
  columnNumber: 13
}));
