# Interactive magnetism with Python

Use this desktop simulation to compare predictions with a model. Students can explore two interacting spins, magnons in a spin chain and magnetic domain walls.

[View the Python source](mag%20%282%29.py) · [Download the script](https://raw.githubusercontent.com/ph7klw76/creative_teaching_methods/main/mag%20%282%29.py)

## Run the demonstration

Save the script as `mag (2).py`. In a Python environment with desktop graphics support, open a terminal in the same folder and run the following commands.

```sh
python -m pip install numpy matplotlib PyQt5
python "mag (2).py"
```

## Prediction questions

| View | Ask before changing the controls |
| --- | --- |
| Two-spin Heisenberg interaction | Which alignment minimises the energy for this sign convention? |
| Magnon dispersion | How does the frequency change as the wavelength increases? |
| Domain wall | How would you identify the centre of the wall from the spin orientations? |

<img width="1135" height="808" alt="Magnetism simulation window and controls" src="https://github.com/user-attachments/assets/8c4cbfa2-337c-46d6-a94e-9bcab73a649e" />

Ask students to sketch a prediction, change one parameter and explain any mismatch. For distribution as a desktop application, see the [PyInstaller walkthrough](https://www.youtube.com/watch?v=wp2pNVUl3lc).
