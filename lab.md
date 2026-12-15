# Checking AI-assisted laboratory analysis

## Fit a damped pendulum

Start with the measured displacement and time. Estimate the period and decay time by eye before fitting a model.

<img width="1020" height="714" alt="Lab analysis example, screen 1" src="https://github.com/user-attachments/assets/a975b10a-ac51-49c7-a6db-079586d737fb" />

> Use nonlinear regression to fit the damped pendulum measurements. State the parameter units and explain how you estimated each uncertainty.

<img width="797" height="1024" alt="Lab analysis example, screen 2" src="https://github.com/user-attachments/assets/37e097bf-11b2-42e8-b481-0b4a4570743d" />

> Plot the observations with the fitted curve. Annotate the equation and its parameters, then show the residuals separately.

<img width="989" height="590" alt="Lab analysis example, screen 3" src="https://github.com/user-attachments/assets/01db5ba5-53f4-40da-9416-44fd2373ca73" />

Check the fitted values against your estimates. Look for systematic patterns in the residuals and ask whether the measurement uncertainties justify the reported precision.

## Compare a model with published results

In this example, I used supplementary data from a [2018 Organic Electronics paper](https://doi.org/10.1016/j.orgel.2018.09.029) with ChatGPT. The aim was to explore relationships in the data, then compare a model prediction with a figure in the paper.

> Analyse the data using a machine learning model. Describe the correlations, show how you evaluated the model and identify limitations.

<img width="1116" height="819" alt="Lab analysis example, screen 4" src="https://github.com/user-attachments/assets/8ff53c47-ec7e-49ee-8b9d-00d46cb7eaa9" />

<img width="1112" height="805" alt="Lab analysis example, screen 5" src="https://github.com/user-attachments/assets/8d83028f-4afe-4d4c-bd99-52f02b8366df" />

<img width="858" height="1032" alt="Lab analysis example, screen 6" src="https://github.com/user-attachments/assets/5abf4959-de4b-4e07-a35d-215708c5df28" />

<img width="825" height="728" alt="Lab analysis example, screen 7" src="https://github.com/user-attachments/assets/10185a3b-2774-42f3-8a49-4f621424f03a" />

> Plot the relationships discussed above. Label the axes with units and distinguish measured values from predictions.

<img width="733" height="812" alt="Lab analysis example, screen 8" src="https://github.com/user-attachments/assets/e8cc75ef-df0f-481a-8f25-697f15acaae1" />

<img width="692" height="830" alt="Lab analysis example, screen 9" src="https://github.com/user-attachments/assets/c6823c01-3d6a-46bc-baf9-392422ae107e" />

## Where the reproduction failed

The analysis did not reproduce the paper’s more challenging contour plot. Try this request and compare the result with the published figure.

> Use random forest predictions of current efficiency (cd/A) to plot contours against the triplet energies of the hole transport layer and electron transport layer. Produce separate panels with the emissive layer triplet energy fixed at 2.60, 2.80 and 3.00 eV.

<img width="658" height="1141" alt="Lab analysis example, screen 10" src="https://github.com/user-attachments/assets/de389521-8757-4f3d-88a4-5ef5b9e84171" />

**Discussion question.** Which regions of each plot have nearby measurements? Identify any assumptions about other device parameters that you would need to reproduce the original comparison.
