import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import evaluation from "../../../data/wine-evaluation.json";

const repository = "https://github.com/Subham-KRLX/Wine-quality-predictor-";
const source = `${repository}/blob/2c45b157821bf861d06631da1392e1fa59eb1f45`;
const commonRatings = evaluation.rating_counts["5"] + evaluation.rating_counts["6"];

export const metadata: Metadata = {
  title: "VinoPredict Case Study",
  description: "How I connected a React interface to a FastAPI wine prediction service, checked the model, and worked through its limitations.",
  alternates: { canonical: "/projects/wine-quality-predictor" },
  openGraph: {
    title: "VinoPredict | Subham Sangwan",
    description: "A project walkthrough covering the prediction flow, validation and an honest look at model evaluation.",
    url: "/projects/wine-quality-predictor",
  },
  twitter: {
    title: "VinoPredict | Subham Sangwan",
    description: "The build, the benchmark and the limitations of my wine quality project.",
  },
};

export default function WineCaseStudy() {
  return (
    <div className="study">
      <a href="#case-study" className="skip-link">Skip to case study</a>
      <header className="bar">
        <Link href="/" className="bar-name">Subham Sangwan</Link>
        <nav aria-label="Case study"><Link href="/#projects">All projects</Link></nav>
      </header>

      <main id="case-study" tabIndex={-1}>
        <article>
          <header className="study-head">
            <h1 className="title">VinoPredict</h1>
            <p className="lead">
              My first model found 2% of the good wines. This is how I got it to 58%, and what that still gets wrong.
            </p>
            <p className="links">
              <a href="https://wine-quality-predictor-pi.vercel.app/" target="_blank" rel="noopener noreferrer">
                Open it <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href={repository} target="_blank" rel="noopener noreferrer">Code</a>
            </p>
          </header>

          <figure className="study-photo">
            <Image src="/projects/wine.webp" alt="VinoPredict home page, with a wine bottle beside the words Taste, measured" width={1600} height={1000} priority sizes="(min-width: 1200px) 1100px, 92vw" />
          </figure>

          <div className="study-text">
            <section aria-labelledby="good-wines">
              <h2 id="good-wines">The 2% problem</h2>
              <p>
                The score model plays it safe and guesses close to average, so it almost never called a wine good. I kept
                it for the score and trained a second model, Extra Trees, with one job: spot wines that tasters rated 7 or higher.
              </p>
              <table>
                <caption>The same 264 good wines, none of them used in training</caption>
                <thead><tr><th scope="col">Method</th><th scope="col">Good wines found</th><th scope="col">Good labels correct</th></tr></thead>
                <tbody>
                  <tr><th scope="row">Score of 7 or higher</th><td>6 of 264 (2%)</td><td>6 of 8 (75%)</td></tr>
                  <tr><th scope="row">Second model</th><td>154 of 264 (58%)</td><td>154 of 251 (61%)</td></tr>
                </tbody>
              </table>
              <p>The price is more false alarms: about 4 in 10 of its good labels are wrong.</p>
            </section>

            <section aria-labelledby="the-task">
              <h2 id="the-task">What it does</h2>
              <p>
                The app estimates a sensory quality rating from 11 chemical measurements and
                a red-or-white wine selection. I worked across the React form, FastAPI prediction
                endpoint and Python model pipeline, rather than leaving the model in a notebook.
              </p>
              <p>
                The data comes from Portuguese Vinho Verde samples. This is a learning project,
                not a replacement for tasting a wine or testing its safety. It does not know the
                brand, grape variety or price.
              </p>
            </section>

            <section aria-labelledby="request-flow">
              <h2 id="request-flow">From a reading to a result</h2>
              <ol>
                <li>The React form collects the readings and flags invalid inputs.</li>
                <li>A JSON request goes to <code>POST /predict</code>. FastAPI checks the values again.</li>
                <li>The backend puts the inputs in the saved feature order, applies the saved scaler and runs both models.</li>
                <li>The API returns a score, a quality label and the readings that moved the score. The interface displays the result or a specific error.</li>
              </ol>
              <p>
                The score model uses 100 trees with a maximum depth of 10. Random
                Forest can model nonlinear relationships in tabular data by averaging tree
                predictions. It is a practical starting point here, not a claim that it is the best model.
              </p>
            </section>

            <section aria-labelledby="validation-work">
              <h2 id="validation-work">The details that mattered</h2>
              <p>
                A generic error was not enough when one reading prevented a prediction.
                The interface maps API validation errors back to the field and includes the
                entered value. For example, free sulfur dioxide cannot exceed total sulfur dioxide.
              </p>
              <p>
                A slow service and an invalid result are different problems. The request code
                handles timeouts, unavailable models and malformed responses separately.
                On startup, the backend also checks that the model, scaler and saved feature
                names agree before accepting them together.
              </p>
            </section>

            <section aria-labelledby="benchmark">
              <h2 id="benchmark">Could another model score better?</h2>
              <p>
                These are saved benchmark results, not measured performance of the live backend.
                They compare models for the score. The Extra Trees candidate here has not replaced the production Random Forest model.
              </p>
              <p>
                The benchmark uses {evaluation.sample_count.toLocaleString("en-US")} rows:
                {" "}{evaluation.train_count.toLocaleString("en-US")} for training and
                {" "}{evaluation.test_count.toLocaleString("en-US")} for testing. Identical
                measurement rows stay in the same partition to avoid testing on copies of training
                examples. Three-fold grouped cross-validation selects the candidate using only the training partition.
              </p>
              <table>
                <caption>Held-out results from the saved benchmark</caption>
                <thead>
                  <tr><th scope="col">Model</th><th scope="col">MAE</th><th scope="col">R²</th></tr>
                </thead>
                <tbody>
                  {evaluation.test_results.map(result => (
                    <tr key={result.name}>
                      <th scope="row">{result.name}</th>
                      <td>{result.mae.toFixed(3)}</td>
                      <td>{result.r2.toFixed(3)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                Lower MAE means a smaller average error in rating points. It is not an accuracy
                percentage. Extra Trees improved the saved test MAE from 0.524 for the depth-10
                Random Forest reference to 0.503, but that alone is not a reason to swap the deployed model.
              </p>
            </section>

            <section aria-labelledby="limitations">
              <h2 id="limitations">Why so many predictions sit near the middle</h2>
              <p>
                This was a question that came up while checking the app: why did large changes
                to the readings still often produce an average-looking score?
                {" "}{((commonRatings / evaluation.sample_count) * 100).toFixed(1)}% of the dataset
                has a rating of 5 or 6. There are just {evaluation.rating_counts["9"]} examples rated 9.
                Combined with tree averaging, that makes predictions near the middle unsurprising.
                It does not prove that every prediction is right.
              </p>
              <p>
                The benchmark still underestimates rare high ratings. Changing every input to
                an extreme value also creates combinations the model may never have seen.
                A number inside a permitted range is not necessarily a familiar sample.
              </p>
            </section>

            <section aria-labelledby="checks-and-next">
              <h2 id="checks-and-next">Checks and what I would do next</h2>
              <p>
                The repository has tests for invalid measurements, feature ordering,
                incompatible model artifacts, request failures and predictions on real red and
                white dataset samples. Evaluation tests also check that duplicate measurements
                do not cross the train/test split.
              </p>
              <p>
                Next, I would version the model artifacts alongside their evaluation report,
                check serving compatibility and compare errors across ratings before promoting
                a new model. I would not stretch the output just to make the score look more varied.
              </p>
            </section>

            <section aria-labelledby="references">
              <h2 id="references">Code and sources</h2>
              <p>The benchmark comes from the report saved at <code>2c45b15</code>, and the good-wine figures from <code>9669fd8</code>.</p>
              <ul>
                <li><a href={`${source}/frontend/src/data/evaluation.json`}>Saved evaluation report</a> and <a href={`${source}/ml_pipeline/evaluate_model.py`}>evaluation script</a></li>
                <li><a href={`${source}/backend/app/model.py`}>Inference code</a> and <a href={`${source}/frontend/src/lib/prediction.js`}>request handling</a></li>
                <li><a href={`${repository}/blob/9669fd8afcd9e6d7489b77c23f1efc99c8cd4a72/docs/model-evaluation.md`}>Evaluation scope and limitations</a></li>
                <li><a href="https://archive.ics.uci.edu/dataset/186/wine+quality">UCI Wine Quality dataset</a>, Cortez et al. (2009), CC BY 4.0</li>
                <li><a href="https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.RandomForestRegressor.html">scikit-learn Random Forest documentation</a></li>
              </ul>
            </section>
          </div>
        </article>
      </main>
      <footer className="study-foot">
        <Link href="/#projects">All projects</Link>
      </footer>
    </div>
  );
}
