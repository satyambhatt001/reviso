<!--
Machine learning, from my handwritten notes (based on Krish Naik's "Complete ML for interviews").
Answers follow my notes; a few points were corrected or completed, marked "Note:" where it matters.
-->

# Basics

## AI vs ML vs DL vs Data Science?
@difficulty: easy
@tags: basics
@frequency: high
@important: true

Think of nested circles: **AI ⊃ ML ⊃ DL**, with Data Science overlapping all of them.

- **AI (Artificial Intelligence):** any application that can do its own task without human intervention.
  - e.g. Netflix recommending action or comedy movies based on what you watched, Amazon recommending headphones after you buy an iPhone, self-driving cars.
- **ML (Machine Learning):** a subset of AI. It provides **statistical tools** to analyze and visualize data, and to make **predictions and forecasts** from it.
- **DL (Deep Learning):** a subset of ML. The plan is to **mimic the human brain** using **multi-layered neural networks**.
- **Data Science:** the overall field of getting insights from data. A data scientist uses ML and DL as tools, along with statistics, analysis and visualization.

## What are the types of machine learning?
@difficulty: easy
@tags: basics
@frequency: high
@important: true

1. **Supervised ML:** the data has an output (label). Two kinds:
   - **Regression:** the output is a continuous number.
   - **Classification:** the output is a class.
2. **Unsupervised ML:** no output variable. Two kinds:
   - **Clustering:** group similar points.
   - **Dimensionality reduction:** reduce the number of input features.
3. **Reinforcement learning:** an agent learns by trial and error from rewards and penalties (games, robotics).

## What is supervised learning? What are independent and dependent features?
@difficulty: easy
@tags: basics, supervised
@frequency: high
@important: true

In supervised learning, the training data has both **inputs** and the **correct output**, and the model learns the mapping between them.

Example: predict **weight** from **age**.

| Age | Weight |
|---|---|
| 24 | 62 |
| 25 | 63 |
| 21 | 72 |
| 24 | 62 |

- **Independent feature (input):** Age. We call these the input features.
- **Dependent feature (output):** Weight. It *depends* on the inputs.

`Age → [model] → Weight`

## Regression vs classification?
@difficulty: easy
@tags: basics, supervised
@frequency: high
@important: true

Both are supervised learning; the difference is the **type of output**.

- **Regression** predicts a **continuous number**: house price, salary, weight from age. If the output variable is continuous, it is a regression problem.
- **Classification** predicts a **class or category**:
  - **Binary:** spam vs not spam, cat vs dog, tumor benign vs malignant
  - **Multiclass:** face recognition, digit recognition

## What is unsupervised learning? What are clustering and dimensionality reduction?
@difficulty: easy
@tags: basics, unsupervised
@frequency: medium

Unsupervised learning has **no dependent (output) variable**. The model finds structure in the inputs by itself.

- **Clustering:** groups similar data points together without labels.
  - The main use is **customer segmentation**: divide customers into groups based on their behaviour, so the business can target each group with the right offers and products.
- **Dimensionality reduction:** reduces the number of input features while keeping the **most important information** (for example, PCA).

# Linear regression

## What is linear regression? What is the hypothesis function?
@difficulty: easy
@tags: linear-regression, supervised
@frequency: high
@important: true

Linear regression is a supervised ML algorithm used to **predict a continuous number** using a **straight-line relationship** between input and output.

Hypothesis: **hθ(x) = θ₀ + θ₁x**

- **θ₀ = intercept:** the value of y when x = 0
- **θ₁ = slope (coefficient):** how much y changes per unit of x
- **xᵢ = data points**

The goal is to find the **best fit line**: the θ₀ and θ₁ that minimise the distance between the line and the points.

With many features: hθ(x) = θ₀ + θ₁x₁ + θ₂x₂ + … + θₙxₙ.

## What is the cost function in linear regression? Walk through an example.
@difficulty: medium
@tags: linear-regression, cost-function
@frequency: high
@important: true

The cost function tells **how wrong the model is**: it compares predicted values with actual values.

**J(θ₀, θ₁) = (1 / 2m) · Σᵢ₌₁ᵐ (hθ(xᵢ) − yᵢ)²**

This is the **squared error function** (mean squared error, with a ½ that makes the derivative cleaner). m = number of data points (training examples). The goal: **minimise J(θ₀, θ₁)**.

**Worked example** with points (1,1), (2,2), (3,3), taking θ₀ = 0 so hθ(x) = θ₁x:

- **θ₁ = 1:** predictions 1, 2, 3, so J = (1/6)[(1−1)² + (2−2)² + (3−3)²] = **0** (perfect line)
- **θ₁ = 0.5:** predictions 0.5, 1, 1.5, so J = (1/6)[0.25 + 1 + 2.25] ≈ **0.58**
- **θ₁ = 0:** predictions 0, 0, 0, so J = (1/6)[1 + 4 + 9] ≈ **2.33**

Plotting J against θ₁ gives a U-shaped curve, and its lowest point (θ₁ = 1) is the **global minimum**.

## What is gradient descent? What is the convergence algorithm?
@difficulty: medium
@tags: linear-regression, gradient-descent, optimization
@frequency: high
@important: true

Gradient descent is an optimization algorithm that **minimises the cost function** by repeatedly moving the parameters downhill.

**Convergence algorithm:** repeat until convergence:

θⱼ := θⱼ − α · ∂J(θ₀, θ₁)/∂θⱼ

For linear regression this becomes:

- θ₀ := θ₀ − α · (1/m) Σ (hθ(xᵢ) − yᵢ)
- θ₁ := θ₁ − α · (1/m) Σ (hθ(xᵢ) − yᵢ) · xᵢ

How it moves:

- If the slope (derivative) is **negative**, θ **increases**.
- If the slope is **positive**, θ **decreases**.

Either way it moves toward the **global minimum**, where the slope is 0. For linear regression the cost is a convex bowl, so there is only one minimum.

## What is the learning rate?
@difficulty: easy
@tags: gradient-descent, hyperparameters
@frequency: high
@important: true

The learning rate **α** decides **how big a step** the model takes during gradient descent.

- **α too small:** training is very slow, taking tiny steps.
- **α too large:** it can overshoot the minimum and never converge.
- A typical starting value is **α = 0.01**.
- **α = 0:** the model never learns, because θ = θ − 0 · ∇J(θ) never changes.

## What is R² (coefficient of determination)?
@difficulty: medium
@tags: linear-regression, metrics
@frequency: high
@important: true

R² is a performance metric used to **verify how well the model fits** in linear regression.

**R² = 1 − SS_res / SS_tot = 1 − Σ(yᵢ − ŷᵢ)² / Σ(yᵢ − ȳ)²**

- SS_res = sum of squared residuals (errors of the model)
- SS_tot = total sum of squares (errors if you just predicted the mean)

Smaller residuals mean SS_res / SS_tot is small, so R² is close to 1, which is better. R² = 0 means the model is no better than predicting the mean.

## What is adjusted R² and why is it needed?
@difficulty: medium
@tags: linear-regression, metrics
@frequency: high
@important: true

Adjusted R² tells how well the model explains the data like R² does, but it also **penalizes unnecessary features**.

**Why it's needed:** R² **always increases (or stays the same) when you add more features**, even useless ones. Adjusted R² increases **only if the new feature actually improves** the model; if new features are useless, it goes down.

**Adj R² = 1 − (1 − R²)(n − 1) / (n − p − 1)**

- n = number of data points
- p = number of features (predictors)

## What are the assumptions of linear regression?
@difficulty: medium
@tags: linear-regression
@frequency: high
@important: true

From my notes:

1. **Linearity:** the relationship between features and the output is (roughly) linear. If it is, the model gives good results.
2. **Normality:** the **residuals (errors)** follow a normal (Gaussian) distribution.
3. **No multicollinearity:** features shouldn't be highly correlated with each other. If x₁ and x₂ are highly correlated, drop one of them.

Also commonly asked:

4. **Homoscedasticity:** the errors have constant variance across all values of x.
5. **Independence:** the errors are independent of each other (important in time series).

**Note:** my notes said the *features* should follow a normal distribution. The actual assumption is about the **residuals**. I also had **standardization and scaling** (z-score, mean 0, std 1) in this list. Scaling isn't an assumption; it's a preprocessing step that helps gradient descent converge faster and is needed for regularization.

# Regularization

## What is Ridge regression (L2 regularization)?
@difficulty: medium
@tags: regularization, ridge
@frequency: high
@important: true

Ridge adds a penalty on the **square of the coefficients** to the cost function:

**Cost = Σ(hθ(xᵢ) − yᵢ)² + λ · Σ(slope)²**

- **Purpose:** prevents **overfitting**.
- It shrinks the coefficients toward zero, but never exactly to zero.
- **λ** controls the strength: λ = 0 is plain linear regression, and a bigger λ means more shrinking.

## What is Lasso regression (L1 regularization)?
@difficulty: medium
@tags: regularization, lasso
@frequency: high
@important: true

Lasso adds a penalty on the **absolute value of the coefficients**:

**Cost = Σ(hθ(xᵢ) − yᵢ)² + λ · Σ|slope|**

Purpose:

1. **Prevents overfitting.**
2. **Feature selection:** it can push some coefficients **exactly to zero**, removing those features.

For example, with hθ(x) = θ₀ + θ₁x₁ + θ₂x₂ + θ₃x₃ + θ₄x₄, Lasso may set θ₃ = 0, so x₃ is dropped.

## Ridge vs Lasso?
@difficulty: medium
@tags: regularization
@frequency: high
@important: true

| | Ridge (L2) | Lasso (L1) |
|---|---|---|
| Penalty | λ · Σ(slope)² | λ · Σ\|slope\| |
| Coefficients | shrunk, never exactly 0 | some become exactly 0 |
| Main use | prevent overfitting | prevent overfitting **+ feature selection** |
| With correlated features | keeps all, shares weight | tends to pick one |

Both are used to **prevent overfitting** and **improve performance** (generalisation). **Elastic Net** combines both.

## How do you handle overfitting?
@difficulty: easy
@tags: fundamentals, regularization
@frequency: high
@important: true

- More training data / data augmentation
- Simpler model, fewer features
- **Regularisation**: L1 (Lasso, gives sparse weights), L2 (Ridge, shrinks weights)
- Dropout, early stopping (neural nets)
- Cross-validation for model selection
- Ensembles (bagging reduces variance)

# Bias and variance

## What are bias and variance? Explain with an analogy.
@difficulty: medium
@tags: bias-variance, fundamentals
@frequency: high
@important: true

**Bias** is the error from **wrong or overly simple assumptions** in the algorithm: how far the model's predictions are from the truth on average. A high-bias model performs poorly even on the training data.

**Variance** is how much the model's predictions **change when it is trained on different data**: how sensitive it is to the specific training set. A high-variance model does well on training data but badly on test data.

**Archery (dartboard) analogy:** you shoot arrows at a target. Each arrow is a prediction and the bullseye is the true value.

- **Bias** = how far your arrows land from the bullseye on average.
  - **High bias:** you consistently miss the target in one direction.
- **Variance** = how spread out your shots are.
  - **High variance:** the arrows are scattered everywhere.
- **Ideal:** arrows tightly grouped on the bullseye, which is **low bias and low variance**.

## Underfitting vs overfitting?
@difficulty: easy
@tags: bias-variance, fundamentals
@frequency: high
@important: true

- **Underfitting = high bias:** the model is **too simple** to learn the pattern.
  - e.g. fitting a straight line to a curved dataset.
  - Analogy: a beginner archer whose arrows always land far from the target.
  - Bad on training data **and** test data.
- **Overfitting = high variance:** the model is **too complex** and **memorizes** the training data, noise included.
  - e.g. a very deep decision tree with too many parameters.
  - Performs perfectly on training data but fails on test data.
  - Analogy: an archer whose shots land all over, sometimes near the bullseye but mostly scattered.
- **Good fit:** low bias and low variance. It learns the real pattern and generalises.

## Given train and test accuracy, how do you tell the bias and variance?
@difficulty: medium
@tags: bias-variance
@frequency: high
@important: true

| Model | Train acc | Test acc | Diagnosis |
|---|---|---|---|
| Model 1 | 90% | 75% | **Low bias, high variance** → overfitting |
| Model 2 | 60% | 55% | **High bias** → underfitting |
| Model 3 | 90% | 92% | **Low bias, low variance** → good (generalized) model |

Rule of thumb:

- Low **train** accuracy means **high bias**.
- A big **gap** between train and test means **high variance**.

**Note:** my notes labelled Model 2 as "high bias, high variance". The train and test scores are close (60 vs 55), so it's really **high bias with low variance**: a classic underfit.

## Explain the bias–variance tradeoff.
@difficulty: medium
@tags: fundamentals
@frequency: high
@important: true

- **Bias**: error from overly simple assumptions → **underfitting** (high train & test error).
- **Variance**: error from sensitivity to the training data → **overfitting** (low train error, high test error).

Expected error = Bias² + Variance + irreducible noise. More model complexity lowers bias but raises variance; aim for the sweet spot using validation data.

From my notes: there is a **trade-off**. Reducing bias often increases variance, and reducing variance often increases bias.

# Logistic regression

## What is logistic regression?
@difficulty: easy
@tags: logistic-regression, classification
@frequency: high
@important: true

Logistic regression is a **classification algorithm** used when the output is **0 or 1**: spam or not spam, cancer or no cancer, win or lose.

**Key idea:**

- Linear regression gives any value (−5, 20, 100…), but classification needs a value between **0 and 1**.
- So we apply the **sigmoid function** to the linear output, which turns any number into a **probability**:

σ(z) = 1 / (1 + e⁻ᶻ), so **hθ(x) = 1 / (1 + e^−(θ₀ + θ₁x))**

- **Decision rule:** predict class 1 when σ(z) ≥ 0.5, which happens when z ≥ 0.

## What is the cost function of logistic regression? Why not MSE?
@difficulty: medium
@tags: logistic-regression, cost-function
@frequency: high
@important: true

If you put the sigmoid into MSE, the cost becomes **non-convex**: a wavy curve with many local minima, so gradient descent can get stuck.

So logistic regression uses **log loss (binary cross-entropy)**:

- Cost = −log(hθ(x)) if y = 1
- Cost = −log(1 − hθ(x)) if y = 0

Combined:

**J(θ) = −(1/m) · Σ [ yᵢ · log(hθ(xᵢ)) + (1 − yᵢ) · log(1 − hθ(xᵢ)) ]**

This is **convex** (one global minimum). It's minimised with the same convergence algorithm: repeat θⱼ := θⱼ − α · ∂J(θ)/∂θⱼ.

## How is logistic regression different from linear regression?
@difficulty: easy
@tags: logistic-regression, linear-regression
@frequency: high
@important: true

| Linear regression | Logistic regression |
|---|---|
| Predicts a **continuous number** | Predicts a **probability (0 to 1)** → class |
| Output range −∞ to +∞ | Output range 0 to 1 (sigmoid) |
| Cost: **MSE** | Cost: **log loss** |
| Fits a **straight line** | Fits an **S-shaped (sigmoid) curve** |
| Regression problems | Classification problems |

# Performance metrics

## What is a confusion matrix?
@difficulty: easy
@tags: metrics, classification
@frequency: high
@important: true

A table that compares **predicted** classes with **actual** classes:

| | Actual 1 | Actual 0 |
|---|---|---|
| **Predicted 1** | TP (true positive) | FP (false positive) |
| **Predicted 0** | FN (false negative) | TN (true negative) |

Examples:

- **FP:** an email that is **not** spam is classified as spam. This is costly in a spam filter, because you lose a real mail.
- **FN:** a patient **has** cancer but the model says no. This is very costly, so recall matters most here.

**Accuracy = (TP + TN) / (TP + TN + FP + FN)**. It can be misleading on imbalanced data.

## Precision vs recall vs F1: when to prefer which?
@difficulty: easy
@tags: metrics
@frequency: high
@important: true

- **Precision** = TP / (TP + FP): of predicted positives, how many were right. Prefer when **false positives are costly** (spam filter).
- **Recall** = TP / (TP + FN): of actual positives, how many we caught. Prefer when **false negatives are costly** (disease detection).
- **F1** = 2·P·R / (P + R): harmonic mean; good for imbalanced classes.

## What is the F-beta score? When do you use β = 0.5 or β = 2?
@difficulty: medium
@tags: metrics
@frequency: medium

**F_β = (1 + β²) · (Precision × Recall) / (β² · Precision + Recall)**

- **β = 1:** this is F1, with equal weight on precision and recall.
- **β = 0.5:** **precision matters more**, so **false positives** are more costly.
- **β = 2:** **recall matters more**, so **false negatives** are more costly.

**Example from my notes, predicting whether the stock market will crash:** both kinds of mistake matter, so we use an F-score and pick β based on which error hurts more. Missing a real crash is a false negative, so use β = 2. Too many false alarms are false positives, so use β = 0.5.

# Classic algorithms

## What is Bayes' theorem?
@difficulty: easy
@tags: naive-bayes, probability
@frequency: medium

Bayes' theorem gives the **probability of an event A given that B has happened**:

**P(A | B) = P(B | A) · P(A) / P(B)**

In words: the probability of A given B equals the probability of B given A, times the probability of A, divided by the probability of B.

## What is Naive Bayes and how does it work?
@difficulty: medium
@tags: naive-bayes, classification
@frequency: high
@important: true

Naive Bayes is a **simple, very fast classification** algorithm. It predicts the class using probability, based on **Bayes' theorem**, with the "naive" assumption that **all features are independent** of each other.

**P(Y | X) = P(X | Y) · P(Y) / P(X)**

**Intuition, a spam filter:**

- If the word "free" appears, spam probability goes up.
- If "offer" appears, spam probability goes up.
- If "money" appears, spam probability goes up.

Naive Bayes treats each word's contribution independently, multiplies the probabilities, and picks the class with the **largest** probability.

- **Where it's used:** text classification, spam filtering, sentiment analysis.
- **Its weakness:** in real data, features are rarely truly independent.

## What is KNN (K-Nearest Neighbours)?
@difficulty: easy
@tags: knn, classification, regression
@frequency: high
@important: true

KNN is a **supervised** algorithm that classifies a new point based on how its **nearest neighbours** are classified. It works for both **classification** and **regression**.

How it works:

1. Pick **K**, the number of neighbours. **K is a hyperparameter**.
2. Find the **K closest points** to the new point.
3. **Classification:** take the **majority vote** of their classes.
4. **Regression:** take the **average** of their values.

Basically, it's pattern matching with neighbours.

**Weaknesses:** it **doesn't work well with outliers or imbalanced datasets**. It's also slow at prediction time, because it compares the new point with every stored point.

## Which distance metrics are used in KNN?
@difficulty: easy
@tags: knn
@frequency: medium

- **Euclidean distance** (straight line): √((x₂ − x₁)² + (y₂ − y₁)²)
- **Manhattan distance** (grid or city-block): |x₂ − x₁| + |y₂ − y₁|

Euclidean is the default. Manhattan is often better in high dimensions or for grid-like data.

## Is normalization required in KNN? Is KNN affected by outliers?
@difficulty: medium
@tags: knn, preprocessing
@frequency: high
@important: true

**Normalization: yes, it's required.** KNN uses **distances** to find the nearest neighbours. If one feature is in thousands (salary) and another in single digits (age), the big feature dominates the distance.

**Outliers: yes, KNN is strongly affected.** It works by finding the nearest neighbours, and if an outlier sits nearby it can wrongly influence the prediction, especially with a small K.

## What is a decision tree? How does it decide where to split?
@difficulty: medium
@tags: decision-tree, classification
@frequency: high
@important: true

A decision tree is a **supervised ML algorithm** that makes decisions by **splitting data into branches**, like a flowchart, based on the **best feature** at each step.

It asks a **series of yes/no questions** and reaches a final decision at a leaf.

**How it chooses the split:** it tries the possible splits and picks the one that makes the child nodes **purest**, measured with **Gini impurity** or **entropy** (information gain).

**Algorithms:**

- **CART:** uses Gini (scikit-learn's default)
- **ID3 and C4.5:** use entropy and information gain

## Entropy vs Gini impurity? What is information gain?
@difficulty: medium
@tags: decision-tree
@frequency: high
@important: true

Both measure **how mixed (impure)** a node is.

- **Entropy:** H(S) = −Σ pᵢ · log₂(pᵢ). For two classes it ranges from 0 (pure) to 1 (50/50).
- **Gini impurity:** 1 − Σ pᵢ². For two classes it ranges from 0 (pure) to 0.5 (50/50).
- **Information gain:** entropy before the split minus the weighted entropy after it. Pick the split with the highest gain.

| | Gini | Entropy |
|---|---|---|
| Measures | impurity | disorder |
| Formula | 1 − Σp² | −Σ p log₂ p |
| Speed | **faster** (no log) | slower |
| Best split | lower Gini | higher information gain |
| Used in | CART | ID3, C4.5 |

**Rule of thumb from my notes:** if the dataset is large and you want faster training, use Gini. Entropy can be slightly better when classes are imbalanced. In practice they give very similar trees.

# Ensemble techniques

## What are ensemble techniques?
@difficulty: easy
@tags: ensembles
@frequency: high
@important: true

**Ensemble learning** combines multiple ML models (called **weak learners**) to build one **strong, better** model.

Many weak models are **combined** into a **strong model**: just like asking many people instead of one before making a decision.

**Why it helps:** one model alone might:

- overfit
- underfit
- make unstable predictions
- miss patterns

Combining models improves **accuracy**, **stability**, **robustness** and **generalization**.

## Bagging vs boosting vs stacking?
@difficulty: medium
@tags: ensembles
@frequency: high
@important: true

| Bagging | Boosting |
|---|---|
| Models trained **in parallel** on bootstrap samples | Models trained **sequentially**, each fixing the previous one's errors |
| Reduces **variance** | Reduces **bias** |
| e.g. Random Forest | e.g. AdaBoost, Gradient Boosting, XGBoost |

**Bagging (bootstrap aggregation).** Goal: reduce variance (overfitting).

- Train many models on **different random samples** of the data.
- Combine their predictions by **majority vote** (classification) or **average** (regression).
- e.g. train 10 decision trees on 10 random subsets and take the majority vote.

**Boosting.** Goal: reduce bias (underfitting).

- Models are trained **sequentially**; each new model focuses on the **errors** of the previous ones.
- The final prediction is a **weighted combination**.
- e.g. AdaBoost, Gradient Boosting, XGBoost, LightGBM.

**Stacking (stacked generalization).** Goal: combine *different types* of models.

- Train different models (e.g. SVM, decision tree, logistic regression).
- A **meta-model** learns how best to combine their outputs.
- e.g. LR + SVM + Random Forest, combined by logistic regression.

**Analogy from my notes:**

- **Bagging** = ask many friends the same question, then vote.
- **Boosting** = ask one friend, they correct their mistakes, then ask again and again.
- **Stacking** = ask different experts, then combine their answers.

## What is a random forest and how does it work?
@difficulty: medium
@tags: ensembles, random-forest
@frequency: high
@important: true

Random forest is an **ensemble** algorithm (bagging) that builds **many decision trees** and combines their results, by majority vote or average, to make a stronger and more accurate model.

**Many weak trees combined make a strong forest.**

It adds two kinds of randomness:

1. **Random rows (bootstrap sampling):** each tree gets a random sample of the data.
2. **Random columns (random features):** each split considers only a random subset of features.

How it works:

- Make random samples of the dataset.
- Build many decision trees.
- At each split, use a random subset of features.
- Combine all trees' predictions:
  - **Classification:** majority vote
  - **Regression:** average

**Intuition:** ask 100 people instead of one. Some may be wrong, but the majority will usually be correct.

## Random forest vs decision tree?
@difficulty: easy
@tags: random-forest, decision-tree
@frequency: high
@important: true

| Random forest | Decision tree |
|---|---|
| Many trees | One tree |
| **Very low overfitting** | **Overfitting** is common |
| **Low variance** | **High variance** |
| Harder to interpret | Easy to interpret |
| Slower | Faster |
| More accurate | Less accurate on its own |

## Is normalization required in random forest? Is it affected by outliers?
@difficulty: medium
@tags: random-forest, preprocessing
@frequency: high
@important: true

**Normalization: no.** Normalization is not required for random forest, or for any single decision tree. Trees split data based on **thresholds** ("is age > 30?"), and scaling a feature doesn't change the order of the values, so the splits stay the same.

**Outliers: not much.** Random forest is **robust to outliers**:

- Splits are threshold-based, so one extreme value doesn't pull the model the way it pulls a regression line.
- An outlier only affects the few trees whose bootstrap samples contain it, and bagging averages its effect away.

## What is AdaBoost and how does it work?
@difficulty: medium
@tags: ensembles, boosting, adaboost
@frequency: medium

**AdaBoost (Adaptive Boosting)** is a boosting algorithm that builds a strong classifier by combining many weak classifiers, usually **small decision trees (stumps)**.

Train one weak model, then fix its mistakes, then train the next, and repeat until you combine them all.

It's called *adaptive* because each new model **focuses more on the mistakes** made by the previous models.

Steps:

1. Start with **equal weights**: every sample gets the same weight.
2. Train a **weak learner**.
3. **Increase the weights of misclassified samples**:
   - w_new = w_old × e^α
   - α = ½ · ln((1 − error) / error)
4. Train the next weak learner on the re-weighted data.
5. **Combine all weak learners**, weighted by α.

A model that performs well (small error) gets a **large α**, so it gets more say in the final vote.

## What is XGBoost?
@difficulty: medium
@tags: ensembles, boosting, xgboost
@frequency: high
@important: true

**XGBoost (Extreme Gradient Boosting)** is an optimized implementation of **gradient boosting**. It builds small decision trees sequentially, where each new tree corrects the errors of the previous ones, using gradient descent to minimise a loss function.

How it works:

1. Start with a simple (weak) model.
2. Build a small tree to fix the errors.
3. Add another tree to fix the remaining errors.
4. Keep adding trees; the model gets stronger with each one.
5. After many rounds, the model is very accurate.

**Analogy:** many weak students solving a tough question, each correcting the previous student's mistakes.

**Why use it:**

- Very high accuracy
- Fast training
- Works well on **structured / tabular** data
- Handles **missing values**
- **Regularization** reduces overfitting
- **Parallel** processing makes it faster than normal boosting

Common uses: credit card fraud detection, loan default prediction, spam detection.

## How does XGBoost learn? Explain the loss, regularization and Taylor approximation.
@difficulty: hard
@tags: xgboost, boosting
@frequency: medium

Boosting builds many weak models (small trees); each tree fixes the errors of the previous ones. It uses gradient descent to learn how to fix mistakes:

**gradient = −∂L / ∂ŷ** (L = loss, ŷ = prediction)

**Loss function:**

- Classification uses **logistic loss**.
- Regression uses **squared** or **absolute error**.

**Objective = Σᵢ L(yᵢ, ŷᵢ) + Σₖ Ω(fₖ)**

- L = loss (how wrong the prediction is)
- **Ω = regularization** (penalty to avoid overfitting): **Ω(f) = γT + ½ λ Σ wⱼ²**
  - T = number of leaves
  - wⱼ = leaf weights
  - γ and λ control complexity

**Second-order Taylor approximation:** XGBoost approximates the loss using both the first and second derivatives:

L(y, ŷ + f(x)) ≈ L + g·f + ½ h·f²

- g = first derivative (**gradient**)
- h = second derivative (**Hessian**, curvature)

So instead of knowing only the direction of error (g), XGBoost also knows how steep the error is (h). This makes learning **much faster and more accurate**.

## How does XGBoost build a tree (split gain and leaf weights)?
@difficulty: hard
@tags: xgboost
@frequency: low

At each tree node:

- You try splits on some features.
- You compute **gain = improvement in loss**.

**Gain = ½ [ G_L² / (H_L + λ) + G_R² / (H_R + λ) − (G_L + G_R)² / (H_L + H_R + λ) ] − γ**

- G_L = sum of gradients in the left split, H_L = sum of Hessians in the left split (same for the right)
- The split is kept only if the gain is positive, which is how γ prunes the tree.

**Leaf weights:** **wⱼ = −Gⱼ / (Hⱼ + λ)**

**Final prediction** adds up all trees: **ŷ = Σₖ fₖ(x)**. Each tree is small, but together they're strong.

**Note:** my notes had the gain formula without the leading ½ and the "− γ" term. Both are part of the standard formula.

# SVM

## What is SVM (Support Vector Machine)?
@difficulty: medium
@tags: svm, classification
@frequency: high
@important: true

SVM is a **supervised** ML algorithm used for **classification** (mainly) and **regression** (SVR).

**SVM tries to find the best boundary (hyperplane) that separates the classes.**

- **Intuition:** you have two groups of points, red and blue. Many possible lines can separate them; SVM chooses the best one.
- **Best line:** the one that is **as far as possible from both classes**. This distance is called the **margin**, and **SVM finds the line with the maximum margin**.
- **Support vectors** are the **closest data points** to the separating boundary. They alone define the boundary.

**In short:** SVM is a margin-based classifier that finds the optimal hyperplane separating the classes with maximum margin. It uses support vectors to define the decision boundary.

## What is the math behind SVM (hyperplane and margin)?
@difficulty: hard
@tags: svm
@frequency: medium

SVM tries to find a hyperplane: **wᵀx + b = 0**

It maximizes the margin: **margin = 2 / ‖w‖**

So it tries to **minimize ½‖w‖²**, subject to **yᵢ(wᵀxᵢ + b) ≥ 1** for every point, meaning every point is on the correct side and outside the margin.

This forms a **convex optimization problem**, which guarantees a global optimum.

## What is soft margin SVM and what does C do?
@difficulty: medium
@tags: svm, hyperparameters
@frequency: high
@important: true

Real-world data is rarely perfectly separable. **Soft margin SVM** allows some misclassification using **slack variables ξᵢ**:

- Constraint: yᵢ(wᵀxᵢ + b) ≥ 1 − ξᵢ
- Cost function: **½‖w‖² + C · Σ ξᵢ**

**C controls the trade-off:**

- **Large C:** strict, little tolerance for misclassification. Gives a narrow margin, **low bias, high variance**.
- **Small C:** more tolerance. Gives a wider margin, **higher bias, low variance**.

## What is the kernel trick in SVM?
@difficulty: medium
@tags: svm, kernels
@frequency: high
@important: true

**What if the data is not linearly separable?** SVM uses **kernel tricks** to transform the data into a **higher dimension**, where it becomes separable.

e.g. data that cannot be separated in 2D becomes separable in 3D. SVM does this transformation **automatically, without explicitly computing it**, which is the trick.

| Kernel | Use |
|---|---|
| **Linear** | linearly separable data |
| **Polynomial** | curved boundaries |
| **RBF (Gaussian)** | most powerful; captures complex patterns |
| **Sigmoid** | neural-network-like behaviour |

**SVM works best for:**

- medium-sized datasets
- high-dimensional data
- when classes have a clear pattern
- when you need strong boundaries

## SVM vs logistic regression?
@difficulty: medium
@tags: svm, logistic-regression
@frequency: medium

| Logistic regression | SVM |
|---|---|
| Maximizes **probability (likelihood)** | Maximizes the **margin** |
| Linear decision boundary | Can be non-linear with kernels |
| **Fast** | **Slower**, especially on big data |
| Gives probabilities | Gives class labels |

## What is SVR (Support Vector Regression)?
@difficulty: medium
@tags: svm, regression
@frequency: low

SVR is the **regression version of SVM**. It tries to fit a function that keeps the target values within an **ε-margin**, while maximizing flatness:

- Points **inside** the ε-tube are not penalized.
- Points **outside** it become **support vectors** and are penalized.
- SVR uses kernels to model non-linear data, and balances smoothness against error with the hyperparameters **C and ε**.

**In short:** SVR fits a smooth function by ignoring errors within ε and penalizing the points outside it, using support vectors to define the regression curve.

# Clustering

## What is K-Means clustering? How does it work?
@difficulty: medium
@tags: clustering, kmeans, unsupervised
@frequency: high
@important: true

K-Means is an **unsupervised ML algorithm** that groups data into **K clusters** based on similarity. K = number of clusters.

Steps:

1. **Choose K** (number of clusters).
2. **Randomly place K centroids.**
3. **Assign** each point to the **nearest** centroid (using Euclidean distance).
4. **Recalculate** each centroid as the mean of its points.
5. **Repeat** steps 3 and 4 until the centroids stop moving.

## When do you use K-Means? What are its applications?
@difficulty: easy
@tags: clustering, kmeans
@frequency: medium

**Use it when:**

- you want to group similar data
- you don't have labels
- you need a simple, fast algorithm

**Applications:**

- customer segmentation
- image compression
- grouping different documents
- anomaly detection

## How do you choose K? What is the elbow method?
@difficulty: medium
@tags: clustering, kmeans
@frequency: high
@important: true

**WCSS (within-cluster sum of squares)** = the sum of squared distances of points from their cluster centroid. **Lower WCSS means tighter clusters, which is better.**

**Elbow method:** a technique to choose the number of clusters K in K-Means.

1. Run K-Means for different values of K (1, 2, 3, …).
2. Plot **K vs WCSS**.
3. WCSS always drops as K grows. Look for the **elbow**: the K where the drop **suddenly slows down**. That's the best K.

## What is the silhouette score?
@difficulty: medium
@tags: clustering, metrics
@frequency: medium

The **silhouette score** measures **how well each point fits within its own cluster** compared with other clusters. It tells **how well separated** the clusters are.

**s(i) = (b(i) − a(i)) / max(a(i), b(i))**

- **a(i)** = average distance from point i to the **other points in its own cluster**
- **b(i)** = average distance from point i to the points in the **nearest other cluster**

**Range: −1 to +1.**

- **+1:** perfectly placed, inside its cluster
- **0:** on the boundary between clusters
- **Negative:** wrong cluster, so bad clustering

Good clustering is when b(i) ≫ a(i), giving a score close to 1.

## What is DBSCAN?
@difficulty: medium
@tags: clustering, dbscan, unsupervised
@frequency: medium

**DBSCAN (Density-Based Spatial Clustering of Applications with Noise)** is an unsupervised algorithm that finds groups of points that are **close and dense**, and marks points far away as **noise**.

- **Dense areas** become clusters.
- **Sparse areas** become noise or outliers.

It uses **2 parameters:**

1. **ε (epsilon):** the max distance to consider points neighbours.
2. **minPts:** the minimum number of points required to form a dense region.

**Use DBSCAN when:**

- clusters are irregular (any shape)
- there is noise or there are outliers
- you don't know the number of clusters

## DBSCAN vs K-Means?
@difficulty: medium
@tags: clustering, dbscan, kmeans
@frequency: medium

| | DBSCAN | K-Means |
|---|---|---|
| Cluster shape | **any shape** | spherical (round) only |
| Outliers | **excellent**: marks them as noise | poor: forces every point into a cluster |
| Number of clusters | found automatically | you must choose K |
| Scaling | needs scaling | needs scaling |
| Speed | fast | **fast** |
| High dimensions | struggles | works better |
| Finds noise | **yes** | **no** |

## What is hierarchical clustering? Agglomerative vs divisive?
@difficulty: medium
@tags: clustering, hierarchical
@frequency: medium

**Hierarchical clustering** groups similar data points step by step and shows the result as a tree.

**Analogy:** it's like arranging family members into a family tree, where similar people form small groups, and those groups combine to form bigger groups.

It creates a structure called a **dendrogram**.

1. **Agglomerative (bottom-up):** the most common.
   - Start with each data point as its own cluster.
   - Keep **merging the two closest clusters** until only one big cluster remains.
   - e.g. imagine 10 students: each student starts alone (10 groups); students with the most similar marks merge; then the next most similar; and so on until all students form one big group.
2. **Divisive (top-down):** start with one big cluster, keep splitting it into smaller clusters, until each point is alone.

**Distances used:** Euclidean distance, Manhattan distance, cosine distance.

## What are linkage methods? What is a dendrogram?
@difficulty: medium
@tags: clustering, hierarchical
@frequency: low

**Linkage** decides how the distance between two **clusters** is measured, which decides which clusters merge:

1. **Single linkage:** distance between the **closest** points in the two clusters. Forms long, chain-like clusters.
2. **Complete linkage:** distance between the **farthest** points. Produces compact, tight clusters.
3. **Average linkage:** the **average** distance between all pairs. Balanced and commonly used.
4. **Ward's linkage:** **minimizes the increase in variance** when merging. The best for spherical, compact clusters and the most widely used in real applications.

**Dendrogram:** a tree diagram showing how the clusters merge or split.

- **Lower branches** show small, similar groups.
- **Higher branches** show bigger groups merging later.

Cut the tree at a chosen height to get your clusters.
