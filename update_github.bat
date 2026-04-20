@echo off
echo [1/3] 변경된 파일들을 찾는 중...
git add .

echo [2/3] 업데이트 내용을 기록하는 중...
set /p commit_msg="업데이트 내용을 입력하세요 (엔터 시 'Update'로 저장): "
if "%commit_msg%"=="" set commit_msg=Update

git commit -m "%commit_msg%"

echo [3/3] 깃허브에 업로드 중...
git push origin main

echo.
echo 완료되었습니다! 아무 키나 누르면 창이 닫힙니다.
pause
