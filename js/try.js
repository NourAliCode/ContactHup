 else if(checkTwo.hasAttribute("checked")){
            cartona+=`
            <div class="col-md-6 mt-3 mt-md-0">
                      <div class="person-card emergency">
                        <div class="person-header d-flex align-items-center gap-3">
                          <div class="person-icon">
                          <span class="position-relative">
                            <span class="position-absolute rounded-circle"><i class="fa-solid fa-heart-pulse"></i></span>
                            SA</span>
                        </div>
                        <div class="person-info">
                          <p class="m-0">sama ahmed</p>
                          <span>
                          <span class="me-1"><i class="fa-solid fa-phone"></i></span>
                          01156284645
                        </span>
                        </div>
                        </div>
                        <div class="person-body mt-3">
                          <p><span class="me-2"><i class="fa-solid fa-envelope"></i></span>
                            nouralimahmoud77@gmai.com</p>
                            <p><span class="me-2"><i class="fa-solid fa-location-dot"></i></span>
                              Grand Street
                            </p>
                            <span class="me-1">Friends</span>
                            <span>
                              <span><i class="fa-solid fa-heart-pulse fa-sm"></i></span>
                              Emergency</span>
                        </div>
                        <div class="person-foot d-flex justify-content-between align-items-center mt-3 ">
                              <div class="foot-licon">
                                <a href="tel:01156284345"><span><i class="fa-solid fa-phone fa-sm"></i></span></a>
                                <button class="border-0 ms-2"><span><i class="fa-solid fa-envelope fa-sm"></i></span></button>
                              </div>
                              <div class="foot-ricon">
                                <button class="me-1"><span><i class="fa-regular fa-star fa-sm"></i></span></button>
                                <button  class="me-1"><span><i class="fa-solid fa-heart-pulse fa-sm"></i></span></button>
                                <button  class="me-1"><span><i class="fa-solid fa-pen fa-sm"></i></span></button>
                                <button onclick="deleteProduct(${i})"><span><i class="fa-solid fa-trash fa-sm"></i></span></button>
                              </div>
                            </div>
                      </div>
                    </div>  `
                    // checkTwo.remove("checked");
        }