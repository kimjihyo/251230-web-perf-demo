# 251230 네부콘 발표 - 웹 애니메이션 성능 최적화

최적화 정도에 따라 단계를 3개로 나누어 `v1`, `v2`, `v3` 브랜치에 커밋했습니다.

### How to run this project

```
pnpm install
pnpm dev
```

### branch v1

`getBoundingClientRect` 사용으로 인한 forced reflow되는 버전

### branch v2

`left`, `top` 사용으로 인한 layout과 paint되는 버전

### branch v3

`transform: translate(...)` 사용으로 layout을 스킵한 버전
