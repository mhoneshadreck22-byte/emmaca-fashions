document.addEventListener('DOMContentLoaded',function(){
  var navToggle=document.getElementById('navToggle');
  var siteNav=document.getElementById('siteNav');
  if(navToggle&&siteNav){
    navToggle.addEventListener('click',function(){
      siteNav.classList.toggle('open');
    });
  }

  var form=document.getElementById('contactForm');
  var result=document.getElementById('contactResult');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var name=form.name.value.trim();
      var email=form.email.value.trim();
      var message=form.message.value.trim();
      if(!name||!email||!message){
        result.textContent='Please complete all fields.';
        result.style.color='crimson';
        return;
      }
      result.textContent='Thanks, your message has been sent (demo).';
      result.style.color='green';
      form.reset();
    });
  }
  // Add-to-cart demo
  document.querySelectorAll('.add-to-cart').forEach(function(btn){
    btn.addEventListener('click',function(){
      var sku=btn.getAttribute('data-sku')||'unknown';
      alert('Added to cart: ' + sku + ' (demo)');
    });
  });
  // Product page data loader
  var slug = document.body && document.body.dataset && document.body.dataset.slug;
  if(slug){
    // Try API first, then fallback to static data file so site works on GitHub Pages
    function renderProduct(p){
      var img = document.getElementById('productImage');
      var title = document.getElementById('productTitle');
      var price = document.getElementById('productPrice');
      var lead = document.getElementById('productLead');
      var sizesEl = document.getElementById('productSizes');
      var detailsEl = document.getElementById('productDetails');
      var addBtn = document.querySelector('.add-to-cart');
      if(img) img.src = p.image;
      if(title) title.textContent = p.title;
      if(price) price.textContent = '$' + p.price;
      if(lead) lead.textContent = p.lead;
      if(sizesEl){
        sizesEl.innerHTML = p.sizes && p.sizes.length ? p.sizes.map(function(s){return '<li>'+s+'</li>'}).join('') : '<li>One size</li>';
      }
      if(detailsEl){
        detailsEl.innerHTML = p.details && p.details.length ? p.details.map(function(d){return '<li>'+d+'</li>'}).join('') : '';
      }
      if(addBtn) addBtn.setAttribute('data-sku', p.sku || 'unknown');
    }

    fetch('/api/products/' + slug).then(function(res){
      if(!res.ok) throw new Error('API not available');
      return res.json();
    }).then(function(p){
      renderProduct(p);
    }).catch(function(){
      // Fallback: load static products JSON
      fetch('/data/products.json').then(function(r){
        if(!r.ok) throw new Error('Static data not found');
        return r.json();
      }).then(function(list){
        var p = list.find(function(x){return x.slug === slug});
        if(!p) throw new Error('Product not found in static data');
        renderProduct(p);
      }).catch(function(err){
        console.error(err);
        var container = document.querySelector('.product-page');
        if(container) container.innerHTML = '<p>Product not found.</p>';
      });
    });
  }
});
