<template>
	<div
		ref="elementRef"
		class="resizable-element"
		:style="{
			position: 'absolute',
			left: `${left}px`,
			top: `${top}px`,
			width: `${width}px`,
			height: `${height}px`,
			cursor: resizingEdge ? cursorMap[resizingEdge] : 'default'
		}"
		@mousedown="startDrag"
	>
		<div
			v-for="edge in edges"
			:key="edge"
			:class="`resize-handle ${edge}`"
			@mousedown.stop="startResize(edge, $event)"
		></div>
		<slot></slot>
	</div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

const elementRef = ref(null);
const left = ref(0);
const top = ref(0);
const width = ref(200);
const height = ref(200);
let isDragging = false;
let startX = 0;
let startY = 0;
let resizingEdge = ref(null);
let resizeStartX = 0;
let resizeStartY = 0;
let resizeStartWidth = 0;
let resizeStartHeight = 0;
const cursorMap = {
	top: "ns-resize",
	right: "ew-resize",
	bottom: "ns-resize",
	left: "ew-resize",
	"top-left": "nwse-resize",
	"top-right": "nesw-resize",
	"bottom-right": "nwse-resize",
	"bottom-left": "nesw-resize"
};

const edges = [
	"top",
	"right",
	"bottom",
	"left",
	"top-left",
	"top-right",
	"bottom-right",
	"bottom-left"
];

function startDrag(e) {
	if (resizingEdge.value) return; // 防止拖动和调整大小冲突
	isDragging = true;
	startX = e.clientX;
	startY = e.clientY;
	document.addEventListener("mousemove", handleMouseMove);
	document.addEventListener("mouseup", stopDrag);
}

function stopDrag() {
	isDragging = false;
	document.removeEventListener("mousemove", handleMouseMove);
	document.removeEventListener("mouseup", stopDrag);
}

function handleMouseMove(e) {
	if (isDragging) {
		left.value = Math.max(0, left.value + e.clientX - startX); // 边界检查
		top.value = Math.max(0, top.value + e.clientY - startY); // 边界检查
		startX = e.clientX;
		startY = e.clientY;
	}
}

function startResize(edge, e) {
	resizingEdge.value = edge;
	resizeStartX = e.clientX;
	resizeStartY = e.clientY;
	resizeStartWidth = width.value;
	resizeStartHeight = height.value;
	document.addEventListener("mousemove", handleResize);
	document.addEventListener("mouseup", stopResize);
}

function handleResize(e) {
	const deltaX = e.clientX - resizeStartX;
	const deltaY = e.clientY - resizeStartY;

	switch (resizingEdge.value) {
		case "top":
			if (resizeStartHeight - deltaY > 50) {
				height.value = resizeStartHeight - deltaY;
				top.value += deltaY;
			}
			break;
		case "right":
			width.value = Math.max(50, resizeStartWidth + deltaX);
			break;
		case "bottom":
			height.value = Math.max(50, resizeStartHeight + deltaY);
			break;
		case "left":
			if (resizeStartWidth - deltaX > 50) {
				width.value = resizeStartWidth - deltaX;
				left.value += deltaX;
			}
			break;
		case "top-left":
			if (resizeStartWidth - deltaX > 50) {
				width.value = resizeStartWidth - deltaX;
				left.value += deltaX;
			}
			if (resizeStartHeight - deltaY > 50) {
				height.value = resizeStartHeight - deltaY;
				top.value += deltaY;
			}
			break;
		case "top-right":
			width.value = Math.max(50, resizeStartWidth + deltaX);
			if (resizeStartHeight - deltaY > 50) {
				height.value = resizeStartHeight - deltaY;
				top.value += deltaY;
			}
			break;
		case "bottom-right":
			width.value = Math.max(50, resizeStartWidth + deltaX);
			height.value = Math.max(50, resizeStartHeight + deltaY);
			break;
		case "bottom-left":
			if (resizeStartWidth - deltaX > 50) {
				width.value = resizeStartWidth - deltaX;
				left.value += deltaX;
			}
			height.value = Math.max(50, resizeStartHeight + deltaY);
			break;
	}
}

function stopResize() {
	resizingEdge.value = null;
	document.removeEventListener("mousemove", handleResize);
	document.removeEventListener("mouseup", stopResize);
}

onMounted(() => {
	const rect = elementRef.value.getBoundingClientRect();
	left.value = rect.left;
	top.value = rect.top;
});

onBeforeUnmount(() => {
	document.removeEventListener("mousemove", handleMouseMove);
	document.removeEventListener("mouseup", stopDrag);
	document.removeEventListener("mousemove", handleResize);
	document.removeEventListener("mouseup", stopResize);
});
</script>

<style scoped>
.resizable-element {
	box-sizing: border-box;
	background-color: #f1f1f1;
	padding: 20px;
	border: 1px solid #ccc;
}

.resize-handle {
	position: absolute;
	width: 8px;
	height: 8px;
	background-color: #fff;
	border: 1px solid #ccc;
	z-index: 1;
}

.resize-handle.top {
	top: -5px;
	left: 50%;
	transform: translateX(-50%);
	cursor: ns-resize;
}

.resize-handle.right {
	top: 50%;
	right: -5px;
	transform: translateY(-50%);
	cursor: ew-resize;
}

.resize-handle.bottom {
	bottom: -5px;
	left: 50%;
	transform: translateX(-50%);
	cursor: ns-resize;
}

.resize-handle.left {
	top: 50%;
	left: -5px;
	transform: translateY(-50%);
	cursor: ew-resize;
}

.resize-handle.top-left {
	top: -5px;
	left: -5px;
	cursor: nwse-resize;
}

.resize-handle.top-right {
	top: -5px;
	right: -5px;
	cursor: nesw-resize;
}

.resize-handle.bottom-right {
	bottom: -5px;
	right: -5px;
	cursor: nwse-resize;
}

.resize-handle.bottom-left {
	bottom: -5px;
	left: -5px;
	cursor: nesw-resize;
}
</style>
