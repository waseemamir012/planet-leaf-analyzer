@echo off
echo Starting Training Process for All Datasets...

cd backend\training

echo.
echo [1/4] Training Guava...
python generic_train.py guava

echo.
echo [2/4] Training Mango...
python generic_train.py mango

echo.
echo [3/4] Training Rice...
python generic_train.py rice

echo.
echo [4/4] Training Tomato...
python generic_train.py tomato

echo.
echo Training Complete! The new .pth and .onnx models have been saved to the backend directory.
pause
