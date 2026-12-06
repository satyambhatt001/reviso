<!--
Deep learning, from my handwritten notes.
Answers follow my notes; corrections are marked "Note:".
-->

# Basics

## What is deep learning and why is it so popular?
@difficulty: easy
@tags: basics
@frequency: high
@important: true

Deep learning is a subset of ML that **mimics the human brain** using **multi-layered neural networks**.

Why it became popular:

1. **Automatic feature extraction:** you don't hand-craft features. e.g. a CNN learns edges, then shapes, then objects by itself.
2. **Scales with data:** classic ML plateaus as data grows, but DL keeps improving with more data.
3. **Hardware:** GPUs and TPUs make training big networks practical.
4. **Frameworks:** TensorFlow (Google) and PyTorch (Facebook/Meta) made it easy to build models.
5. **Complex data:** it works on images, audio, text and video, where classic ML struggles.

## What are the main types of deep learning networks?
@difficulty: easy
@tags: basics
@frequency: high
@important: true

| Network | Data | Used for |
|---|---|---|
| **ANN** (artificial neural network) | tabular data | regression, classification |
| **CNN** (convolutional neural network) | images, video | image classification, object detection (R-CNN, Mask R-CNN, YOLO) |
| **RNN** (recurrent neural network, LSTM, GRU) | sequences | NLP, time series, speech |

## Black-box vs white-box models?
@difficulty: easy
@tags: basics, interpretability
@frequency: medium

- **White-box model:** you can see and explain **how** it makes a decision. e.g. linear regression, logistic regression, decision tree.
- **Black-box model:** gives accurate results but its internal logic is **hard to interpret**. e.g. deep neural networks, random forest, XGBoost.

Trade-off: black-box models are usually more accurate; white-box models are easier to trust and explain (important in banking and healthcare). Tools like SHAP and LIME help explain black-box models.

# Perceptron and propagation

## What is a perceptron? How does it work?
@difficulty: easy
@tags: perceptron
@frequency: high
@important: true

A perceptron is the **simplest neural network**: a single neuron that does **binary classification**.

Steps:

1. Take the inputs x₁, x₂, …
2. Multiply each by its **weight** and add a **bias**: **z = w₁x₁ + w₂x₂ + b**
3. Pass z through an **activation function** (a step function): output 1 if z ≥ 0, else 0.

**Example from my notes, will a student pass?** One input, marks, with w = 1 and b = −40. Then z = marks − 40, so a student with 55 gets z = 15, which is pass; a student with 30 gets z = −10, which is fail.

**Loan approval example:** w₁ = 0.5 (income), w₂ = 0.8 (credit score), b = −50.

- Income 120, credit 60: z = 60 + 48 − 50 = **58**, so **approve**.
- Income 50, credit 30: z = 25 + 24 − 50 = **−1**, so **reject**.

## How does a perceptron learn?
@difficulty: medium
@tags: perceptron
@frequency: medium

With the **perceptron learning rule**: after each prediction, nudge the weights by the error.

**wᵢ = wᵢ + η (y − ŷ) xᵢ** and **b = b + η (y − ŷ)**

- η = learning rate
- y = actual label, ŷ = predicted label
- If the prediction is right, y − ŷ = 0 and nothing changes.

It converges only if the data is **linearly separable**. A single perceptron can't learn XOR.

## Single-layer vs multi-layer perceptron?
@difficulty: easy
@tags: perceptron, ann
@frequency: high
@important: true

| Single-layer perceptron | Multi-layer perceptron (MLP) |
|---|---|
| Input layer → output, no hidden layer | Input → **one or more hidden layers** → output |
| Only **linearly separable** problems | **Non-linear** problems (e.g. XOR) |
| Step activation | Non-linear activations (ReLU, sigmoid…) |
| Learning rule | **Backpropagation** |

## What is forward propagation?
@difficulty: easy
@tags: propagation
@frequency: high
@important: true

Forward propagation is passing the input **through the network, layer by layer, to get the prediction**.

At each neuron: **z = Σ wᵢxᵢ + b**, then **a = activation(z)**, and a becomes the input to the next layer.

**Example from my notes:** study hours and sleep hours give z = 1.8. With sigmoid, σ(1.8) = 1 / (1 + e⁻¹·⁸) ≈ **0.86**, so the predicted probability of passing is 86%.

## What is backpropagation?
@difficulty: medium
@tags: propagation, backprop
@frequency: high
@important: true

Backpropagation is how a neural network **learns**: it sends the error **backwards** from the output to update every weight.

1. Forward pass gives the prediction ŷ.
2. Compute the **loss**. In the example above, the true value is 1 and the prediction 0.86, so the error is 1 − 0.86 = **0.14**.
3. Use the **chain rule** to compute how much each weight contributed to the loss: ∂L/∂w.
4. Update every weight with an optimizer: **w = w − η · ∂L/∂w**.
5. Repeat for many epochs until the loss is small.

## What is the vanishing gradient problem?
@difficulty: medium
@tags: backprop, activation
@frequency: high
@important: true

In backprop, gradients are **multiplied layer by layer** (chain rule). Sigmoid and tanh have small derivatives (sigmoid's max is 0.25), so in a deep network the gradient becomes **tiny** in the early layers, and those layers barely learn.

Fixes: **ReLU** and its variants, good weight initialization (He / Xavier), **batch normalization**, residual connections (ResNet), and LSTM/GRU for RNNs.

The opposite problem, **exploding gradients**, is fixed with gradient clipping.

# Loss functions

## Loss function vs cost function?
@difficulty: easy
@tags: loss
@frequency: high
@important: true

- **Loss function:** the error for **one** training example. e.g. (y − ŷ)².
- **Cost function:** the **average** loss over the **whole dataset** (or batch). e.g. (1/n) Σ (y − ŷ)².

The optimizer minimizes the cost.

## Explain the regression loss functions: MSE, MAE, Huber, RMSE.
@difficulty: medium
@tags: loss, regression
@frequency: high
@important: true

| Loss | Formula | Advantages | Disadvantages |
|---|---|---|---|
| **MSE** | (1/n) Σ (y − ŷ)² | differentiable, one global minimum, smooth for gradient descent | **not robust to outliers** (squaring makes big errors huge); units are squared |
| **MAE** | (1/n) Σ \|y − ŷ\| | **robust to outliers**, same units as y | not differentiable at 0, so convergence is slower |
| **Huber** | MSE when \|error\| ≤ δ, MAE beyond δ | combines both: smooth near 0, robust to outliers | needs tuning of δ |
| **RMSE** | √MSE | same units as y, easy to interpret | still sensitive to outliers |

## Which loss functions are used for classification?
@difficulty: easy
@tags: loss, classification
@frequency: high
@important: true

- **Binary cross-entropy (log loss):** binary classification, with sigmoid at the output.
  - −[y log ŷ + (1 − y) log(1 − ŷ)]
- **Categorical cross-entropy:** multi-class with one-hot labels, with softmax at the output.
  - −Σ yᵢ log ŷᵢ
- **Sparse categorical cross-entropy:** same, but labels are integers instead of one-hot.

# Activation functions

## Why do we need activation functions?
@difficulty: easy
@tags: activation
@frequency: high
@important: true

Activation functions add **non-linearity**. Without them, stacking many layers is still just one linear function (a linear combination of linear functions is linear), so the network could only learn straight-line boundaries, no matter how deep it is.

They also decide whether and how strongly a neuron "fires", and some (sigmoid, softmax) turn outputs into probabilities.

## Sigmoid vs tanh?
@difficulty: medium
@tags: activation
@frequency: high
@important: true

**Sigmoid:** σ(x) = 1 / (1 + e⁻ˣ), output **0 to 1**.

- ✅ Gives a probability, so it's good for the **binary output layer**.
- ❌ **Vanishing gradient** (the derivative is at most 0.25).
- ❌ **Not zero-centred**, so updates zig-zag.
- ❌ The exponential is slow to compute.

**Tanh:** tanh(x) = (eˣ − e⁻ˣ) / (eˣ + e⁻ˣ), output **−1 to 1**.

- ✅ **Zero-centred**, so it trains faster than sigmoid.
- ❌ Still has vanishing gradients at large |x|.

## What is ReLU? What are its advantages and problems?
@difficulty: medium
@tags: activation, relu
@frequency: high
@important: true

**ReLU(x) = max(0, x)**: the output is x if positive, else 0.

Advantages:

- **Solves vanishing gradient** for positive inputs (the derivative is 1).
- **Very fast** to compute, no exponential.
- Converges faster; it is the default for hidden layers.

Problem, **dying ReLU:** for negative inputs the output and gradient are 0. If a neuron always gets negative input, it stops learning forever ("dead neuron").

It's also not zero-centred.

## Leaky ReLU vs PReLU vs ELU?
@difficulty: medium
@tags: activation
@frequency: medium

All three fix the **dying ReLU** problem by giving a non-zero output for negative inputs:

- **Leaky ReLU:** f(x) = x if x > 0, else **0.01x**. A small fixed slope for negatives.
- **PReLU (Parametric ReLU):** f(x) = x if x > 0, else **αx**, where **α is learned** during training.
- **ELU (Exponential Linear Unit):** f(x) = x if x > 0, else **α(eˣ − 1)**. Smooth, outputs close to zero-centred, but slower (exponential).

## Which activation function should you use where?
@difficulty: easy
@tags: activation
@frequency: high
@important: true

| Activation | Range | Where |
|---|---|---|
| **ReLU** | 0 to ∞ | **hidden layers** (default) |
| Leaky ReLU / PReLU / ELU | −∞ (small) to ∞ | hidden layers, when ReLU neurons die |
| **Tanh** | −1 to 1 | hidden layers in RNNs |
| **Sigmoid** | 0 to 1 | **output layer, binary classification** |
| **Softmax** | 0 to 1, sums to 1 | **output layer, multi-class** |
| **Linear** | −∞ to ∞ | **output layer, regression** |

# Optimizers

## What is an optimizer and why do we need one?
@difficulty: easy
@tags: optimizers
@frequency: high
@important: true

An optimizer is the algorithm that **updates the weights and biases to minimize the loss**. Backprop tells us the gradient; the optimizer decides **how big a step to take and in which direction**.

A good optimizer means faster convergence, avoiding local minima and saddle points, and a better final accuracy.

## What is gradient descent? Batch vs stochastic vs mini-batch?
@difficulty: easy
@tags: optimizers, gradient-descent
@frequency: high
@important: true

Iteratively update parameters in the direction opposite to the gradient: `θ = θ − α·∇J(θ)`.

- **Batch GD:** the whole dataset per step. Stable but slow, and needs a lot of memory.
- **Stochastic GD (SGD):** one sample per step. Fast but noisy; the noise can help escape shallow minima.
- **Mini-batch GD:** small batches (32–256). The standard choice: a balance of speed and stability, and GPU-friendly.

## What are momentum and NAG?
@difficulty: medium
@tags: optimizers
@frequency: medium

**Momentum:** SGD zig-zags. Momentum keeps a **running average of past gradients** (velocity), like a ball rolling downhill that builds speed.

- vₜ = β·vₜ₋₁ + η·∇L, then w = w − vₜ (β ≈ 0.9)
- Smooths the path and speeds up convergence.

**NAG (Nesterov Accelerated Gradient):** "look ahead" momentum. It computes the gradient at the position where momentum is **about to take** the weights, not the current position, so it slows down before overshooting.

## AdaGrad vs RMSprop vs Adam?
@difficulty: medium
@tags: optimizers, adam
@frequency: high
@important: true

These are **adaptive learning rate** optimizers: each parameter gets its own learning rate.

- **AdaGrad:** divides the learning rate by the **sum of all past squared gradients**. Good for sparse data, but the sum keeps growing, so the learning rate **shrinks to almost zero** and training stops.
- **RMSprop:** fixes AdaGrad by using an **exponentially decaying average** of squared gradients instead of the full sum, so the learning rate doesn't die.
- **Adam (Adaptive Moment Estimation):** **momentum + RMSprop**.
  - 1st moment mₜ = β₁mₜ₋₁ + (1 − β₁)g (mean of gradients, like momentum)
  - 2nd moment vₜ = β₂vₜ₋₁ + (1 − β₂)g² (like RMSprop)
  - **Bias correction:** m̂ = m / (1 − β₁ᵗ), v̂ = v / (1 − β₂ᵗ), because m and v start at 0
  - w = w − η · m̂ / (√v̂ + ε)
  - Defaults: β₁ = 0.9, β₂ = 0.999, η = 0.001. **Adam is the default choice in most projects.**

# Frameworks

## What are TensorFlow and Keras? What are they used for?
@difficulty: easy
@tags: frameworks, tensorflow, keras
@frequency: medium

- **TensorFlow:** Google's open-source deep learning framework. It handles tensors, automatic differentiation, GPU/TPU training and deployment (TF Serving, TF Lite for mobile).
- **Keras:** the **high-level API** on top of TensorFlow (`tf.keras`). It makes building models simple: a few lines for a whole network.
- **PyTorch:** Meta's framework; more Pythonic and popular in research.

Uses: image classification, object detection, NLP, recommendation systems, time-series forecasting.

## What are the common Keras layers?
@difficulty: easy
@tags: keras
@frequency: medium

| Layer | What it does |
|---|---|
| **Dense** | fully connected layer: every neuron connects to every input |
| **Conv2D** | convolution over images to extract features |
| **MaxPooling2D** | downsamples feature maps |
| **Flatten** | turns 2D feature maps into a 1D vector |
| **Dropout** | randomly turns off neurons during training to **reduce overfitting** |
| **LSTM** | recurrent layer for sequences |

```python
model = Sequential([
    Conv2D(32, (3,3), activation='relu', input_shape=(28,28,1)),
    MaxPooling2D((2,2)),
    Flatten(),
    Dense(128, activation='relu'),
    Dropout(0.5),
    Dense(10, activation='softmax'),
])
model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])
```

# CNN

## What is a CNN and why do we need it for images?
@difficulty: medium
@tags: cnn
@frequency: high
@important: true

A **Convolutional Neural Network** is a deep learning model built for **images** (grid-like data).

**Why not a normal ANN?** Even a small 32×32 colour image has 32 × 32 × 3 = **3072 inputs**. Fully connecting that to a hidden layer needs a huge number of weights, trains slowly, overfits, and **ignores the spatial structure** (which pixels are next to which).

CNN fixes this with:

- **Local connections:** each neuron looks at a small patch, not the whole image.
- **Weight sharing:** the same filter slides over the whole image, so there are far fewer parameters.
- **Translation invariance:** a cat is detected wherever it is in the image.

**Architecture:** Input → **Convolution → ReLU → Pooling** (repeated) → **Flatten → Dense → Output**.

## What does the convolution layer do? What is a filter?
@difficulty: medium
@tags: cnn
@frequency: high
@important: true

A **filter (kernel)** is a small matrix of weights, e.g. 3×3. It **slides over the image**; at each position it multiplies element-wise with the patch and sums, giving one number in the **feature map**.

- Each filter learns to detect one **feature**: early layers find **edges** (vertical, horizontal), deeper layers find shapes and then whole objects.
- e.g. a vertical-edge filter [[1,0,−1],[1,0,−1],[1,0,−1]] gives a large output where brightness changes from left to right.
- The filter values are **learned** through backprop, not hand-written.

## Why is ReLU used in CNNs?
@difficulty: easy
@tags: cnn, activation
@frequency: medium

After each convolution, ReLU(x) = max(0, x) is applied because it:

- **adds non-linearity**
- **removes negative values** (noise) from the feature map
- makes **training faster**

ReLU is almost always used in CNN hidden layers.

## What is the pooling layer? Max vs average pooling?
@difficulty: easy
@tags: cnn, pooling
@frequency: high
@important: true

The pooling layer **downsamples** the feature map.

What it does:

- **reduces the spatial size** (height and width)
- **keeps the important information**
- **reduces computation** and the number of parameters

Types:

- **Max pooling** (most common): takes the **maximum** value from each region. e.g. 2×2 max pooling turns each 2×2 block into its largest value, halving the height and width.
- **Average pooling:** takes the **average** of each region.

Benefits: helps **prevent overfitting** and makes the model **robust to small shifts** in the image.

## What do the flatten, fully connected and output layers do?
@difficulty: easy
@tags: cnn
@frequency: high
@important: true

- **Flatten layer:** converts the 2D feature maps into a **1D vector**, to prepare the data for the dense layers.
- **Fully connected (Dense) layer:** works like a traditional neural network; it **learns the final combination of features**. Used for classification and decision making.
- **Output layer:** the activation and loss depend on the task:

| Task | Activation | Loss |
|---|---|---|
| Binary classification | sigmoid | binary cross-entropy |
| Multi-class classification | softmax | categorical cross-entropy |
| Regression | linear | MSE |

## How is a CNN trained?
@difficulty: medium
@tags: cnn, propagation
@frequency: medium

Like any neural network, with **forward and backward propagation**:

- **Forward:** image → convolution → ReLU → pooling → (repeat) → flatten → dense → output.
- Compute the **loss** between the output and the true label.
- **Backward:** backprop computes the gradients for the **filter weights** and the dense weights; the optimizer (usually Adam) updates them.
- Repeat over many epochs.

## What is padding in a CNN?
@difficulty: medium
@tags: cnn, padding
@frequency: high
@important: true

Convolution shrinks the image, and pixels at the **edges** are covered by the filter fewer times than central pixels. **Padding** adds a border around the image to **prevent information loss, especially at the edges**.

- **Valid padding (no padding):** the output shrinks.
- **Same padding:** padding is chosen so the **output size = input size**. With stride 1 this means P = (F − 1) / 2, e.g. P = 1 for a 3×3 filter.
- Usually the border is filled with **zeros (zero padding)**.

e.g. a 6×6 image padded with 1 becomes 8×8; a 3×3 filter on it gives a 6×6 output, the same as the input.

**Note:** my notes listed zero padding and same padding as two types. Zero padding is *what* you fill with; same vs valid is *how much* you pad.

## What is stride? How do you calculate the output size of a convolution?
@difficulty: medium
@tags: cnn, stride
@frequency: high
@important: true

**Stride** is how many pixels the filter (kernel) **moves at a time** while sliding over the image: the **step size** of the filter. Stride 1 moves one pixel; stride 2 skips every other position and roughly halves the output.

**Output size = ⌊(N − F + 2P) / S⌋ + 1**

- N = input size
- F = filter size
- P = padding
- S = stride

Examples:

- N = 6, F = 3, P = 0, S = 1 gives (6 − 3)/1 + 1 = **4**
- N = 6, F = 3, P = 1, S = 1 gives (6 − 3 + 2)/1 + 1 = **6** (same padding)
- N = 7, F = 3, P = 0, S = 2 gives (7 − 3)/2 + 1 = **3**

**Note:** the division is rounded down (floor) when it isn't exact.
