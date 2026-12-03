<template>
  <span class="line"></span>
</template>

<style>
/* =========================================================
   LINE - always centred on the page, grows and shrinks
   from the middle towards both sides
========================================================= */
.line {
    position: relative;
    display: block;
    width: 100%;
    height: 0;
    margin-top: 10.417vw;
}

.line::after {
    content: "";
    position: absolute;
    top: 0;
    left: 50%;
    width: 41.667vw;
    height: max(1px, 0.069vw);
    border-radius: 0.694vw;
    background: #e9dc27b8;
    transform: translateX(-50%) scaleX(0.3);
    transform-origin: center;
    animation: breathingline 30s ease-in-out infinite;
}

@keyframes breathingline {
    0%,
    100% {
        transform: translateX(-50%) scaleX(0.3);
        opacity: 0.5;
    }
    50% {
        transform: translateX(-50%) scaleX(1.4);
        opacity: 1;
    }
}

/* PHONES (< 600px) */
@media (max-width: 599.98px) {

    .line {
        margin-top: 14vw;
    }

    .line::after {
        width: 60vw;
    }
}
</style>
