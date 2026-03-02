const grid = document.getElementById("productGrid");

const products = [

    { file: "adidasjacket.jpeg", name: "Adidas Performance Jacket" },
    { file: "adidasshoe.jpeg", name: "Adidas Elite Training Shoes" },
    { file: "adidasshoe2.jpeg", name: "Adidas Power Court Shoes" },
    { file: "adidasshoe3.jpeg", name: "Adidas SpeedFlex Shoes" },
    { file: "adidasshoe4.jpeg", name: "Adidas Pro Active Shoes" },
    { file: "adidasshorts.jpeg", name: "Adidas Match Day Shorts" },
    { file: "adidasshorts1.jpeg", name: "Adidas Performance Shorts" },
    { file: "adidastracks.jpeg", name: "Adidas Track Pants Elite" },
    { file: "adidastracks2.jpeg", name: "Adidas Premium Track Suit" },
    { file: "adidastracks3.jpeg", name: "Adidas Athletic Track Pants" },
    { file: "adidastracks4.jpeg", name: "Adidas ProFit Tracks" },
    { file: "adidastracks5.jpeg", name: "Adidas Training Tracks" },
    { file: "AdidasTshirt.jpeg", name: "Adidas DryFit T-Shirt" },
    { file: "adidaszippersuit.jpeg", name: "Adidas Zipper Training Suit" },
    { file: "dynafix.jpeg", name: "Dynafix Performance Support Tape" },
    { file: "Footballersjersey.jpeg", name: "Premium Football Match Jersey" },
    { file: "Fsoshoe.jpeg", name: "Football Pro Cleats" },
    { file: "Fsoshoe1.jpeg", name: "Elite Football Stud Shoes" },
    { file: "Hikesocks.jpeg", name: "High Performance Sports Socks" },
    { file: "kneesupportwear.jpeg", name: "Professional Knee Support Gear" },

    { file: "Nikeair.jpeg", name: "Nike Air Performance Shoes" },
    { file: "NikeMbappe.jpeg", name: "Nike Mbappé Edition Jersey" },
    { file: "Nikeshoe1.jpeg", name: "Nike Court Training Shoes" },
    { file: "Nikeshoe2.jpeg", name: "Nike Speed Runner Shoes" },
    { file: "Nikeshoe3.jpeg", name: "Nike Pro Active Shoes" },
    { file: "Nikeshoe4.jpeg", name: "Nike Dynamic Grip Shoes" },
    { file: "Nikeshoe5.jpeg", name: "Nike All-Terrain Sports Shoes" },
    { file: "Nikeshoe6.jpeg", name: "Nike Elite Performance Shoes" },

    { file: "pacetracks.jpeg", name: "Pace Performance Track Pants" },
    { file: "premiumfootballjerseys.jpeg", name: "Premium Club Football Jersey" },

    { file: "pumajacket.jpeg", name: "Puma Athletic Training Jacket" },
    { file: "Pumashoe.jpeg", name: "Puma Power Court Shoes" },
    { file: "pumatracks.jpeg", name: "Puma Track Pants Elite" },
    { file: "Pumatracks1.jpeg", name: "Puma ProFit Tracks" },
    { file: "pumatracks2.jpeg", name: "Puma Premium Training Tracks" },
    { file: "Pumavests.jpeg", name: "Puma Sports Vest" },
    { file: "pumavests2.jpeg", name: "Puma Performance Vest" },

    { file: "tracks1.jpeg", name: "Professional Track Pants" },
    { file: "trackshorts.jpeg", name: "Elite Sports Shorts" },
    { file: "ultrafitsportswear.jpeg", name: "UltraFit Sportswear Set" },
    { file: "underarmourtracks.jpeg", name: "Under Armour Performance Tracks" },

    { file: "Niketracks.jpeg", name: "Nike Premium Track Pants" }

];

if (grid) {
    products.forEach(product => {
        grid.innerHTML += `
            <div class="product-card">
                <img src="images/${product.file}" alt="${product.name}">
                <h3>${product.name}</h3>
            </div>
        `;
    });
}