"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import Link from "next/link";

type Workload = {
  id: string;
  provider: string;
  modelTier: string;
  modelId: string;
  monthlyRequests: string;
  inputTokens: string;
  outputTokens: string;
  taskType: string;
  quality: string;
  repeatedPrefix: string;
  canWait: string;
};

const providers = [
  "OpenAI",
  "Anthropic",
  "Google Gemini",
  "Mistral",
  "DeepSeek",
  "Hosted open-weight model",
];

const taskTypes = [
  "Chat",
  "Classification / extraction",
  "Summarization",
  "Code generation",
  "RAG / Q&A",
  "Agentic / multi-step",
];

const qualityOptions = [
  { value: "frontier", label: "Must stay frontier" },
  { value: "good-enough", label: "Good enough is fine" },
  { value: "cheapest", label: "Cheapest that works" },
];

const STORAGE_KEY = "llm-optimizer-workloads";
const CHANGE_EVENT = "llm-workloads-change";

const defaultWorkloads: Workload[] = [
  {
    id: "initial-workload",
    provider: "OpenAI",
    modelTier: "flagship",
    modelId: "",
    monthlyRequests: "",
    inputTokens: "",
    outputTokens: "",
    taskType: "Chat",
    quality: "good-enough",
    repeatedPrefix: "0",
    canWait: "0",
  },
];

function createWorkload(): Workload {
  return {
    id: crypto.randomUUID(),
    provider: "OpenAI",
    modelTier: "flagship",
    modelId: "",
    monthlyRequests: "",
    inputTokens: "",
    outputTokens: "",
    taskType: "Chat",
    quality: "good-enough",
    repeatedPrefix: "0",
    canWait: "0",
  };
}

// Subscribe React to changes in browser storage.
function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

// Read the current saved data.
function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY);
}

// Provide the default value during server rendering.
function getServerSnapshot() {
  return null;
}

// Save data and notify React.
function saveWorkloads(workloads: Workload[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(workloads));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// Convert saved JSON into workload data.
function parseWorkloads(snapshot: string | null): Workload[] {
  if (!snapshot) {
    return defaultWorkloads;
  }

  try {
    const parsed: unknown = JSON.parse(snapshot);

    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as Workload[];
    }
  } catch {
    console.error("Could not read saved workloads.");
  }

  return defaultWorkloads;
}

export default function OptimizerPage() {
  const savedSnapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const workloads = parseWorkloads(savedSnapshot);

  const [message, setMessage] = useState("");

  // Update an existing workload.
  function updateWorkload(
    id: string,
    field: keyof Workload,
    value: string
  ) {
    const updatedWorkloads = workloads.map((workload) =>
      workload.id === id
        ? { ...workload, [field]: value }
        : workload
    );

    saveWorkloads(updatedWorkloads);
  }

  // Add another workload.
  function addWorkload() {
    saveWorkloads([...workloads, createWorkload()]);
    setMessage("");
  }

  // Remove a workload.
  function removeWorkload(id: string) {
    if (workloads.length === 1) {
      setMessage("You need at least one workload.");
      return;
    }

    const updatedWorkloads = workloads.filter(
      (workload) => workload.id !== id
    );

    saveWorkloads(updatedWorkloads);
    setMessage("");
  }

  // Validate the form.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const invalid = workloads.some((workload) => {
      const requests = Number(workload.monthlyRequests);
      const input = Number(workload.inputTokens);
      const output = Number(workload.outputTokens);
      const prefix = Number(workload.repeatedPrefix);
      const wait = Number(workload.canWait);

      return (
        !workload.modelId.trim() ||
        !Number.isFinite(requests) ||
        requests < 1 ||
        !Number.isFinite(input) ||
        input < 0 ||
        !Number.isFinite(output) ||
        output < 0 ||
        !Number.isFinite(prefix) ||
        prefix < 0 ||
        prefix > 100 ||
        !Number.isFinite(wait) ||
        wait < 0 ||
        wait > 100
      );
    });

    if (invalid) {
      setMessage(
        "Please complete all fields correctly. Percentages must be between 0 and 100."
      );
      return;
    }

    setMessage(
      `${workloads.length} workload(s) saved successfully in this browser.`
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-4xl">

        <Link
          href="/"
          className="text-sm text-blue-400 hover:text-blue-300"
        >
          ← Back to home
        </Link>

        <div className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
            LLM Cost Optimizer
          </p>

          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            Tell us about your AI workload
          </h1>

          <p className="mt-3 max-w-2xl text-slate-400">
            Describe the AI models your business uses, their
            monthly usage and your quality requirements.
            We will use these details to estimate possible savings.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">

          {workloads.map((workload, index) => (
            <section
              key={workload.id}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-7"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-semibold">
                  Workload {index + 1}
                </h2>

                <button
                  type="button"
                  onClick={() => removeWorkload(workload.id)}
                  className="rounded-lg border border-red-900 px-3 py-2 text-sm text-red-400 hover:bg-red-950"
                >
                  Remove
                </button>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor={`provider-${workload.id}`}
                    className="mb-2 block text-sm text-slate-300"
                  >
                    AI Provider
                  </label>

                  <select
                    id={`provider-${workload.id}`}
                    value={workload.provider}
                    onChange={(e) =>
                      updateWorkload(workload.id, "provider", e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
                  >
                    {providers.map((provider) => (
                      <option key={provider} value={provider}>
                        {provider}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor={`tier-${workload.id}`}
                    className="mb-2 block text-sm text-slate-300"
                  >
                    Model Tier
                  </label>

                  <select
                    id={`tier-${workload.id}`}
                    value={workload.modelTier}
                    onChange={(e) =>
                      updateWorkload(workload.id, "modelTier", e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
                  >
                    <option value="flagship">Flagship model</option>
                    <option value="mid-tier">Mid-tier model</option>
                    <option value="smallest">Smallest / Economy model</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor={`model-${workload.id}`}
                    className="mb-2 block text-sm text-slate-300"
                  >
                    Exact Model ID
                  </label>

                  <input
                    id={`model-${workload.id}`}
                    type="text"
                    required
                    value={workload.modelId}
                    onChange={(e) =>
                      updateWorkload(workload.id, "modelId", e.target.value)
                    }
                    placeholder="Enter your provider's API model ID"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
                  />

                  <p className="mt-2 text-xs text-slate-500">
                    Verified model suggestions will be added in the next stage.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor={`requests-${workload.id}`}
                    className="mb-2 block text-sm text-slate-300"
                  >
                    Monthly API Requests
                  </label>

                  <input
                    id={`requests-${workload.id}`}
                    type="number"
                    min="1"
                    required
                    value={workload.monthlyRequests}
                    onChange={(e) =>
                      updateWorkload(workload.id, "monthlyRequests", e.target.value)
                    }
                    placeholder="e.g. 100000"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`input-${workload.id}`}
                    className="mb-2 block text-sm text-slate-300"
                  >
                    Average Input Tokens per Request
                  </label>

                  <input
                    id={`input-${workload.id}`}
                    type="number"
                    min="0"
                    required
                    value={workload.inputTokens}
                    onChange={(e) =>
                      updateWorkload(workload.id, "inputTokens", e.target.value)
                    }
                    placeholder="e.g. 2000"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`output-${workload.id}`}
                    className="mb-2 block text-sm text-slate-300"
                  >
                    Average Output Tokens per Request
                  </label>

                  <input
                    id={`output-${workload.id}`}
                    type="number"
                    min="0"
                    required
                    value={workload.outputTokens}
                    onChange={(e) =>
                      updateWorkload(workload.id, "outputTokens", e.target.value)
                    }
                    placeholder="e.g. 500"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`task-${workload.id}`}
                    className="mb-2 block text-sm text-slate-300"
                  >
                    Task Type
                  </label>

                  <select
                    id={`task-${workload.id}`}
                    value={workload.taskType}
                    onChange={(e) =>
                      updateWorkload(workload.id, "taskType", e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
                  >
                    {taskTypes.map((task) => (
                      <option key={task} value={task}>
                        {task}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor={`quality-${workload.id}`}
                    className="mb-2 block text-sm text-slate-300"
                  >
                    Quality Requirement
                  </label>

                  <select
                    id={`quality-${workload.id}`}
                    value={workload.quality}
                    onChange={(e) =>
                      updateWorkload(workload.id, "quality", e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
                  >
                    {qualityOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor={`prefix-${workload.id}`}
                    className="mb-2 block text-sm text-slate-300"
                  >
                    Requests Sharing Repeated Prefix (%)
                  </label>

                  <input
                    id={`prefix-${workload.id}`}
                    type="number"
                    min="0"
                    max="100"
                    required
                    value={workload.repeatedPrefix}
                    onChange={(e) =>
                      updateWorkload(workload.id, "repeatedPrefix", e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`wait-${workload.id}`}
                    className="mb-2 block text-sm text-slate-300"
                  >
                    Requests That Can Wait Up to 24 Hours (%)
                  </label>

                  <input
                    id={`wait-${workload.id}`}
                    type="number"
                    min="0"
                    max="100"
                    required
                    value={workload.canWait}
                    onChange={(e) =>
                      updateWorkload(workload.id, "canWait", e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
                  />
                </div>

              </div>
            </section>
          ))}

          <button
            type="button"
            onClick={addWorkload}
            className="w-full rounded-xl border border-dashed border-slate-600 py-4 font-medium text-blue-400 hover:border-blue-500 hover:bg-slate-900"
          >
            + Add Another Workload
          </button>

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-4 font-semibold hover:bg-blue-500"
          >
            Save Workload Details
          </button>

          {message && (
            <p
              role="status"
              className="rounded-lg border border-slate-700 bg-slate-900 p-4 text-sm text-slate-300"
            >
              {message}
            </p>
          )}

        </form>

        <p className="mt-8 text-center text-xs text-slate-500">
          Your workload details are currently saved in this browser.
        </p>

      </div>
    </main>
  );
}
