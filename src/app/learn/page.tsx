import type { Metadata } from "next";
import { Brain, Cpu, Sparkles, Rocket, ArrowRight, ExternalLink, Lightbulb } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata: Metadata = {
  title: "Learn",
  description: "Beginner-friendly learning path for AI, machine learning, deep learning, and generative AI — built for GDG On Campus VTU Build Hour.",
};

const modelCards = [
  {
    name: "Linear Regression",
    what: "Predicts a number by finding the best-fit line through data points.",
    useWhen: "You want to predict a continuous value (like price, score, or temperature).",
    realWorld: "Predicting house prices based on size and location features.",
    pros: ["Simple and fast", "Easy to interpret", "Good baseline model"],
    limitations: ["Assumes a linear relationship", "Sensitive to outliers"],
    example: `from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split

# X = features (e.g., square_feet), y = target (e.g., price)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = LinearRegression()
model.fit(X_train, y_train)
predictions = model.predict(X_test)
print("R^2 score:", model.score(X_test, y_test))`,
    dataset: "California Housing or a simple house-price CSV",
    challenge: "Predict student exam scores based on study hours.",
  },
  {
    name: "Logistic Regression",
    what: "Predicts a category (usually yes/no) by estimating probabilities.",
    useWhen: "You need binary or multi-class classification.",
    realWorld: "Detecting whether an email is spam or not spam.",
    pros: ["Works well for simple classification", "Outputs probabilities", "Fast to train"],
    limitations: ["Struggles with complex non-linear patterns"],
    example: `from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)
print("Accuracy:", model.score(X_test, y_test))`,
    dataset: "Titanic survival dataset or SMS Spam Collection",
    challenge: "Build a spam vs. not-spam message classifier.",
  },
  {
    name: "Decision Trees",
    what: "Makes predictions by learning a series of if/else questions from data.",
    useWhen: "You want an interpretable model that handles non-linear patterns.",
    realWorld: "Predicting whether a loan applicant is likely to default.",
    pros: ["Easy to visualize and explain", "Handles mixed feature types"],
    limitations: ["Can overfit if the tree is too deep"],
    example: `from sklearn.tree import DecisionTreeClassifier

model = DecisionTreeClassifier(max_depth=4, random_state=42)
model.fit(X_train, y_train)
print("Accuracy:", model.score(X_test, y_test))`,
    dataset: "Iris dataset or Titanic dataset",
    challenge: "Classify iris flower species and visualize the tree.",
  },
  {
    name: "Random Forest",
    what: "Combines many decision trees to make a more accurate, stable prediction.",
    useWhen: "You want better accuracy than a single tree with less tuning.",
    realWorld: "Predicting customer churn from usage patterns.",
    pros: ["Strong baseline performance", "Reduces overfitting vs. one tree"],
    limitations: ["Less interpretable than a single tree", "Larger model size"],
    example: `from sklearn.ensemble import RandomForestClassifier

model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)
print("Accuracy:", model.score(X_test, y_test))`,
    dataset: "Titanic, Heart Disease, or customer churn dataset",
    challenge: "Compare a decision tree vs. random forest on the same dataset.",
  },
  {
    name: "K-Nearest Neighbors (KNN)",
    what: "Classifies a point based on the labels of its closest neighbors in the data.",
    useWhen: "You have a small dataset and want a simple, intuitive model.",
    realWorld: "Recommending similar products based on user behavior.",
    pros: ["Simple to understand", "No training step in the usual sense"],
    limitations: ["Slow on large datasets", "Sensitive to feature scaling"],
    example: `from sklearn.neighbors import KNeighborsClassifier
from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

model = KNeighborsClassifier(n_neighbors=5)
model.fit(X_train_scaled, y_train)
print("Accuracy:", model.score(X_test_scaled, y_test))`,
    dataset: "Iris dataset or handwritten digits (small version)",
    challenge: "Try different values of K and see how accuracy changes.",
  },
  {
    name: "Support Vector Machines (SVM)",
    what: "Finds the best boundary (margin) that separates classes.",
    useWhen: "You have a medium-sized dataset and need a strong classifier.",
    realWorld: "Classifying handwritten digits or text categories.",
    pros: ["Effective in high-dimensional spaces", "Works well with clear margins"],
    limitations: ["Can be slow on large datasets", "Needs tuning (kernel, C)"],
    example: `from sklearn.svm import SVC
from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

model = SVC(kernel="rbf", C=1.0)
model.fit(X_train_scaled, y_train)
print("Accuracy:", model.score(X_test_scaled, y_test))`,
    dataset: "Digits dataset (scikit-learn) or Breast Cancer dataset",
    challenge: "Compare linear vs. RBF kernel on the same dataset.",
  },
  {
    name: "Naive Bayes",
    what: "A probabilistic classifier based on Bayes' theorem with a simple independence assumption.",
    useWhen: "You are working with text classification or high-dimensional sparse data.",
    realWorld: "Email spam filtering and sentiment classification.",
    pros: ["Very fast", "Works surprisingly well for text", "Simple baseline"],
    limitations: ["Independence assumption is often unrealistic"],
    example: `from sklearn.naive_bayes import MultinomialNB
from sklearn.feature_extraction.text import CountVectorizer

vectorizer = CountVectorizer()
X_train_vec = vectorizer.fit_transform(text_train)
X_test_vec = vectorizer.transform(text_test)

model = MultinomialNB()
model.fit(X_train_vec, y_train)
print("Accuracy:", model.score(X_test_vec, y_test))`,
    dataset: "SMS Spam Collection or movie review sentiment dataset",
    challenge: "Build a simple spam detector using text messages.",
  },
  {
    name: "K-Means Clustering",
    what: "Groups similar data points into K clusters without using labels.",
    useWhen: "You want to discover structure in unlabeled data.",
    realWorld: "Customer segmentation for marketing.",
    pros: ["Simple and scalable", "Good for exploration"],
    limitations: ["You must choose K", "Sensitive to initialization and scale"],
    example: `from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

kmeans = KMeans(n_clusters=3, random_state=42, n_init=10)
clusters = kmeans.fit_predict(X_scaled)
print("Cluster centers shape:", kmeans.cluster_centers_.shape)`,
    dataset: "Mall Customer Segmentation or Iris (without labels)",
    challenge: "Cluster customers into groups and describe each group.",
  },
];

function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="mt-4 overflow-x-auto rounded-xl bg-[#1a1a1a] p-4 text-[13px] leading-6 text-[#e8eaed]">
      <code>{code}</code>
    </pre>
  );
}

export default function LearnPage() {
  return (
    <div className="bg-background">
      <section className="border-b border-border bg-white bg-grid">
        <div className="container-page py-16 sm:py-20">
          <p className="eyebrow">Learning center</p>
          <h1 className="heading-1 mt-4 text-foreground max-w-4xl">
            Learn AI &amp; Machine Learning by building.
          </h1>
          <p className="mt-5 max-w-3xl body-large">
            A beginner-friendly path for GDG On Campus VTU Build Hour. Start from the basics, understand core
            models, and work your way up to deep learning and generative AI projects.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {[
              { href: "#foundations", label: "Foundations" },
              { href: "#ml-models", label: "ML Models" },
              { href: "#deep-learning", label: "Deep Learning" },
              { href: "#generative-ai", label: "Generative AI" },
              { href: "#build-projects", label: "Build Projects" },
            ].map((l) => (
              <a key={l.href} href={l.href} className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-[#3c4043] hover:border-[#c7d2e0] hover:bg-surface-alt transition-colors">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Level 1 */}
      <section id="foundations" className="section-padding scroll-mt-24">
        <div className="container-page">
          <div className="flex items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e8f0fe] text-[#1a73e8]">
              <Lightbulb className="h-6 w-6" />
            </div>
            <SectionHeader
              eyebrow="Level 1"
              title="Foundations"
              description="The core ideas you need before building your first machine learning project."
            />
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              { term: "What is AI?", def: "Artificial Intelligence is the broad field of building systems that can perform tasks that normally require human intelligence — like recognizing images, understanding language, or making decisions." },
              { term: "What is Machine Learning?", def: "Machine Learning (ML) is a subset of AI where systems learn patterns from data instead of being programmed with explicit rules. You give the model examples, and it learns how to make predictions." },
              { term: "What is Deep Learning?", def: "Deep Learning is a subset of ML that uses neural networks with many layers. It is especially powerful for images, audio, and language — but it usually needs more data and compute." },
              { term: "What is a dataset?", def: "A dataset is a collection of examples used to train or evaluate a model. It can be a CSV file, a folder of images, text documents, or any structured collection of data." },
              { term: "What are features and labels?", def: "Features are the inputs (the information you give the model). Labels are the answers you want the model to predict. For example: features = house size/location, label = house price." },
              { term: "What is training and testing?", def: "Training is when the model learns patterns from data. Testing is when we evaluate the model on data it hasn't seen before to check whether it actually learned — not just memorized." },
              { term: "What is a prediction?", def: "A prediction is the model's output for a new input. It could be a number (price), a category (spam/not spam), or a generated response (text)." },
            ].map((item) => (
              <div key={item.term} className="rounded-2xl border border-border bg-white p-6 shadow-card">
                <h3 className="font-display text-lg font-semibold text-foreground">{item.term}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.def}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#d2e3fc] bg-brand-light p-6">
            <p className="font-semibold text-foreground">Beginner tip</p>
            <p className="mt-2 text-sm leading-7 text-[#3c4043]">
              You don&apos;t need to memorize everything. The best way to learn ML is to pick one small problem, use a real dataset, and build a simple model end-to-end.
            </p>
          </div>
        </div>
      </section>

      {/* Level 2 */}
      <section id="ml-models" className="section-padding bg-white border-y border-border scroll-mt-24">
        <div className="container-page">
          <div className="flex items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e6f4ea] text-[#137333]">
              <Brain className="h-6 w-6" />
            </div>
            <SectionHeader
              eyebrow="Level 2"
              title="Machine Learning Models"
              description="Core algorithms every beginner should know. Start simple, then compare models on the same dataset."
            />
          </div>

          <div className="mt-10 space-y-6">
            {modelCards.map((m) => (
              <article key={m.name} className="rounded-2xl border border-border bg-background p-6 sm:p-8">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-3xl">
                    <h3 className="font-display text-2xl font-semibold text-foreground">{m.name}</h3>
                    <p className="mt-3 text-[#3c4043] leading-7">{m.what}</p>
                  </div>
                  <span className="inline-flex shrink-0 rounded-full bg-white border border-border px-3 py-1 text-xs font-medium text-muted">
                    Beginner-friendly
                  </span>
                </div>
                <div className="mt-6 grid gap-6 lg:grid-cols-2">
                  <div className="space-y-4 text-sm">
                    <div>
                      <p className="font-semibold text-foreground">Real-world use case</p>
                      <p className="mt-1 text-muted leading-6">{m.realWorld}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">When to use it</p>
                      <p className="mt-1 text-muted leading-6">{m.useWhen}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Advantages</p>
                      <ul className="mt-1 space-y-1 text-muted">
                        {m.pros.map((p) => <li key={p} className="leading-6">• {p}</li>)}
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Limitations</p>
                      <ul className="mt-1 space-y-1 text-muted">
                        {m.limitations.map((p) => <li key={p} className="leading-6">• {p}</li>)}
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Recommended dataset</p>
                      <p className="mt-1 text-muted leading-6">{m.dataset}</p>
                    </div>
                    <div className="rounded-xl bg-[#fef7e0] border border-[#f9e7b8] p-4">
                      <p className="font-semibold text-[#6a4a00]">Practice challenge</p>
                      <p className="mt-1 text-[#6a4a00]/90 leading-6">{m.challenge}</p>
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">Small Python example</p>
                    <CodeBlock code={m.example} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Level 3 */}
      <section id="deep-learning" className="section-padding scroll-mt-24">
        <div className="container-page">
          <div className="flex items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#fef7e0] text-[#b06000]">
              <Cpu className="h-6 w-6" />
            </div>
            <SectionHeader
              eyebrow="Level 3"
              title="Deep Learning"
              description="When simple models aren't enough — neural networks that learn complex patterns from images, text, and sequences."
            />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              { name: "Neural Networks", desc: "The foundation of deep learning. Layers of connected neurons learn to transform inputs into predictions. Start here to understand how deep learning works.", use: "Tabular data, basic image/text tasks, learning the fundamentals." },
              { name: "CNN (Convolutional Neural Networks)", desc: "Designed for images. CNNs learn spatial patterns like edges, shapes, and objects using convolutional filters.", use: "Image classification, object detection, medical imaging." },
              { name: "RNN / LSTM", desc: "Designed for sequences. RNNs process data step by step; LSTMs handle longer sequences by remembering important context.", use: "Time series, simple text tasks, sequence prediction." },
              { name: "Transformers", desc: "The architecture behind modern AI. Transformers use attention to understand relationships in data (especially text) in parallel.", use: "Language models, translation, summarization, code generation." },
              { name: "Transfer Learning", desc: "Instead of training from scratch, start from a pre-trained model and adapt it to your task. This saves time, data, and compute.", use: "Small datasets, image classification, NLP tasks with limited data." },
            ].map((t) => (
              <div key={t.name} className="rounded-2xl border border-border bg-white p-6 shadow-card">
                <h3 className="font-display text-xl font-semibold text-foreground">{t.name}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{t.desc}</p>
                <p className="mt-4 text-sm"><span className="font-semibold text-foreground">Common uses: </span><span className="text-muted">{t.use}</span></p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-border bg-white p-6">
            <p className="font-semibold text-foreground">Practical advice</p>
            <p className="mt-2 text-sm leading-7 text-muted">
              Don&apos;t jump to deep learning too early. If a simple model (like logistic regression or random forest) solves your problem, use it. Deep learning shines when you have lots of data and complex patterns (images, audio, natural language).
            </p>
          </div>
        </div>
      </section>

      {/* Level 4 */}
      <section id="generative-ai" className="section-padding bg-white border-y border-border scroll-mt-24">
        <div className="container-page">
          <div className="flex items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#fce8e6] text-[#c5221f]">
              <Sparkles className="h-6 w-6" />
            </div>
            <SectionHeader
              eyebrow="Level 4"
              title="Generative AI"
              description="Build with large language models and modern AI tools — while understanding how they work and how to use them responsibly."
            />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              { name: "LLM Fundamentals", desc: "Large Language Models are trained on massive text data to predict the next token. They can generate text, answer questions, summarize, and write code — but they can also be wrong.", tip: "Always verify important outputs." },
              { name: "Tokens & Embeddings", desc: "Tokens are the chunks of text a model reads/writes. Embeddings are numeric representations of meaning — similar ideas end up close together in vector space.", tip: "Embeddings power search, recommendations, and RAG." },
              { name: "Prompt Engineering", desc: "The practice of writing clear instructions for an AI model. Good prompts give context, constraints, examples, and a clear desired format.", tip: "Be specific. Show examples. Ask for structured output." },
              { name: "RAG (Retrieval-Augmented Generation)", desc: "A pattern where you retrieve relevant documents and give them to the model as context before it answers. This grounds responses in your own data.", tip: "Use RAG when the model needs knowledge it wasn't trained on." },
              { name: "Vector Databases", desc: "Databases designed to store and search embeddings efficiently. They help you find semantically similar content.", tip: "Common choices include pgvector, Pinecone, Weaviate, and Chroma." },
              { name: "AI APIs", desc: "APIs let you use powerful models from your own apps. You send a prompt, get a response. Always protect your API keys and respect usage limits and terms.", tip: "Never commit API keys. Use environment variables." },
              { name: "AI Agents", desc: "Agents are systems that can use tools, plan steps, and take actions to complete a goal — not just answer a single prompt.", tip: "Start simple: one tool, clear boundaries, human oversight." },
            ].map((t) => (
              <div key={t.name} className="rounded-2xl border border-border bg-background p-6">
                <h3 className="font-display text-xl font-semibold text-foreground">{t.name}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{t.desc}</p>
                <p className="mt-4 text-sm text-[#3c4043]"><span className="font-semibold">Tip:</span> {t.tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Level 5 */}
      <section id="build-projects" className="section-padding scroll-mt-24">
        <div className="container-page">
          <div className="flex items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e6f4ea] text-[#137333]">
              <Rocket className="h-6 w-6" />
            </div>
            <SectionHeader
              eyebrow="Level 5"
              title="Build Projects"
              description="The best way to learn is to ship something. Pick a challenge at your level and submit it to Build Hour."
            />
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              {
                level: "Beginner",
                color: "border-google-green",
                items: [
                  "Explore a dataset and visualize 3 interesting patterns",
                  "Train a classifier on the Iris dataset",
                  "Build a spam/not-spam text classifier",
                  "Predict house prices with linear regression",
                  "Create a notebook explaining a model in your own words",
                ],
              },
              {
                level: "Intermediate",
                color: "border-google-blue",
                items: [
                  "Build a movie recommendation baseline",
                  "Create a sentiment analysis app for reviews",
                  "Compare 3 ML models on the same dataset and report results",
                  "Build a simple image classifier with transfer learning",
                  "Make a Streamlit app that serves your model",
                ],
              },
              {
                level: "Advanced",
                color: "border-google-red",
                items: [
                  "Build a RAG-based Q&A app over your own documents",
                  "Create an AI agent that uses tools to solve a task",
                  "Fine-tune or adapt a pre-trained model for a niche problem",
                  "Build an end-to-end ML pipeline with evaluation and docs",
                  "Create a responsible AI demo with clear limitations",
                ],
              },
            ].map((group) => (
              <div key={group.level} className={`rounded-2xl border border-border border-t-4 ${group.color} bg-white p-6 shadow-card`}>
                <h3 className="font-display text-xl font-semibold text-foreground">{group.level}</h3>
                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-muted leading-6">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-foreground/30 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-brand px-8 py-10 text-white flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold">Built something? Share it.</h3>
              <p className="mt-2 text-[#d2e3fc]">Submit your project through a GitHub pull request and get featured in the gallery.</p>
            </div>
            <ButtonLink href="/submit" size="lg" className="bg-white text-brand hover:bg-[#f1f3f4] shrink-0">
              Submit a project <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Resources note */}
      <section className="border-t border-border bg-white py-12">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2 className="font-display text-xl font-semibold text-foreground">A note on resources</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              External links on this page point to genuine learning resources (Google, scikit-learn, Kaggle, etc.). They are provided for learning convenience and are not claimed as GDG On Campus VTU original content. Always check the license/terms of datasets and models you use in your projects.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <a href="https://developers.google.com/machine-learning/crash-course" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand hover:underline">Google ML Crash Course <ExternalLink className="h-3.5 w-3.5" /></a>
              <a href="https://scikit-learn.org/stable/user_guide.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand hover:underline">scikit-learn User Guide <ExternalLink className="h-3.5 w-3.5" /></a>
              <a href="https://www.kaggle.com/learn" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand hover:underline">Kaggle Learn <ExternalLink className="h-3.5 w-3.5" /></a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
