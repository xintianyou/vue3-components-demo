<script setup>
const imgs = [
  "https://k.sinaimg.cn/n/news/transform/20171113/puY7-fynship2141885.jpg/w700d1q75cms.jpg?by=cms_fixed_width",
  "https://grinews.cn/news/wp-content/uploads/2022/11/ADDY4466.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR39kdzTQDuZ1q08HcAvo9Oo5FcL5VzDKgmzGwPlq1umQ&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS-b4K1OEh2d-tqPtbPUf3Eg48mCi8W55UOMJu1walEw&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCl-nrFFasiJuzWVApe9MV6DH8ycNBiqLZNqiryd5c5Q&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFzRgiyQelp1MVbzgtWzWN31RzRkzytyiVAPHP7FYByw&s",
  "https://hkcms.centanet.com/FileUpload/11277/2ef7589d-7409-4444-b139-0b5f2c32cd26.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFHY4XC1hGt-a_BXm12XXjWlcabR3GQRv4alVp113dog&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC1gVumlb7JLjaexM96d4xs46n4pPqtY215kEvf62org&s",
  "https://pic.baike.soso.com/ugc/baikepic2/0/20231030175133-2057155645_jpeg_862_574_347897.jpg/0",
  "https://ichef.bbci.co.uk/ace/ws/640/cpsprodpb/1912/production/_105981460_d9ff6226-aae3-4bba-8634-d26742299c80.jpg",
  "https://img2.chinadaily.com.cn/images/202109/08/61386710a310efa1e3bb6314.jpeg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1T8xfaqsbpgKRN76tUpO4a5c6YJQJtjnk3KSdGwZiZQ&s",
  "https://fluv.com/blog/wp-content/uploads/sites/2/2023/08/%E6%9C%AA%E5%91%BD%E5%90%8D%E8%A8%AD%E8%A8%88-9.png",
  "https://uc.udn.com.tw/photo/2023/08/30/0/24621843.jpg",
];
const vLazy = {
  mounted: (el, binding) => {
    console.log(el, binding);
    const { url, placeholder } = binding.value;
    el.src = placeholder;
    const observer = new IntersectionObserver(
      (entries) => {
        console.log("[ entries ] >", entries);
        const { target, isIntersecting } = entries[0];
        if (isIntersecting) {
          target.src = url;
          observer.unobserve(target);
        }
      },
      {
        root: document.querySelector(".box"),
        threshold: 0.5,
      }
    );
    observer.observe(el);
  },
};
</script>

<template>
  <div class="box">
    <img
      v-for="item in imgs"
      :key="item"
      v-lazy="{
        url: item,
        placeholder:
          'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQug7c7Z4lIvWIdWFiK5jcWhn0gx3dRFKSc_UWgWUQnfg&s',
      }"
      alt="懒加载"
    />
  </div>
</template>

<style scoped>
.box {
  width: 400px;
  height: 600px;
  overflow: auto;
}
.box img {
  width: 100%;
  display: block;
  min-height: 200px;
  margin-bottom: 10px;
}
</style>
