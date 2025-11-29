// هذا هو الفلاج الحقيقي قبل التشفير:
// flag{you_found_me}

// الآن نخليه مشفر حتى ما يبين بسهولة:
const encoded = "ZmxhZ3t5b3VfZm91bmRfbWV9"; // Base64

(function(){
  let flag = atob(encoded); // يفك Base64
  console.log("The hidden flag is:", flag);
})();