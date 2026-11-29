// ########### day 8 js exercises  map / filter / reduce ###########
// these funcs products array pe run krenge & existing array ko chang ni krege, new banayege

// ################### map ###################

const getProductNames = (products) => {
    return products.map((product) => {
        return product.name;
    });
};


// func to add tax in products price, ...products copies rest of the fields
const addPriceWithTax = (products, taxPercent) => {
  
    return products.map((product) => {
        const priceWithTax = product.price + (product.price * taxPercent) /100;
        return {...product, priceWithTax: Math.round(priceWithTax * 100)/100}; //upto 2 decimal tak 
    });

};

//cards pe sirf kam ki cheeze dikhani h, destructuring se uthayege
const getCardData = (products) => {
    return products.map( ({id, name, price, rating, stock}) => (
        {
            id,
            title: name,
            priceLabel: '£' + price.toFixed(2),
            rating,
            inStock: stock > 0,
        }
    ));

}

// ################### filters ###################
const filterByCategory = (products, category) => {
    if(category === 'all') {
        return products; //all means koi filter ni
    }
    return products.filter((product) => {
        return product.category.toLowerCase() === category.toLowerCase();
    });
};

const filterByPriceRange = ((products, minPrice, maxPrice) => {
    return products.filter((product) => {
        return product.price >= minPrice && product.price <= maxPrice;
    });
});

const getInStockProducts = (products) => {
    return products.filter((product) => {
        return product.stock > 0;
    });
};

const searchProducts = (products, searchText) => {
    const text = searchText.trim().toLowerCase();
    return products.filter(({name, brand, category}) => {
        return [name, brand, category].some((field) => {
            return String(field ?? '').toLowerCase().includes(text);
        });
    });
}

// sare filters ik sath... filters = {category, minPrice, maxPrice, inStockOnly, searcText}, koi v choda ja sakta h isley
const applyFilters = (products, filters = {} ) => { // (products array, filter object)

    const {
        category = 'all',
        minPrice = 0,
        maxPrice = Infinity,
        inStockOnly = false,
        searchText = '',
    } = filters; //destrucnting + default values

    let result = filterByCategory(products, category);
    result = filterByPriceRange(result, minPrice, maxPrice);

    //agar stocl me h
    if(inStockOnly) {
        result = getInStockProducts(result);
    }

    if(searchText) {
        result = searchProducts(result, searchText);
    }

    return result;

}


// ################### sort.reduce ###################
const getUniqueBrands = (products) => {
    return [...new Set(products.map((product) => {
        return product.brand
    }))].sort();
};

const updateProduct = (product, changes) => {
    return ({...product, ...changes});
}   

//product k kuch fields alag krke baki ko 'details' me rakha using rwst
const splitProduct = (product) => {
    const {
        id,
        name,
        price,
        ...details
    } = product;

    return {id, name, price, details};
};

//{  Gaming: [...products], Phones: [...products] }
const groupByCategory = (products) => {
    
    return products.reduce((groups, product) => {
        if(!groups[product.category]) {
            groups[product.category] = [];
        }
        groups[product.category].push(product);
        return groups; //reduce ke nxt iteration me fir se pas kia

    }, {});


}

//kis category me kitne prodycts h {Gaming: 3, Phones: 16, ...}
const getCategoryCounts = (products) => {
    
    return products.reduce((counts, product) => {
        counts[product.category] = (counts[product.category] || 0)+1;
        return counts;
    }, {});

};

// print [ {category: 'smartphones', count: 3}, ........] 
const getCategorySummary = (products) => {
    const counts = getCategoryCounts(products);
    
    return Object.entries(counts).map(([category, count]) => {
        return {category, count}
    });

};

// sort by : price, rating, name,...... order: asc ya desc
const sortProducts = (products, sortBy, order = 'asc') => {
    const sorted = [...products].sort((a, b) => {
        if(typeof a[sortBy] === 'string') {
            return a[sortBy].localeCompare(b[sortBy]);
        }

        return a[sortBy] - b[sortBy];

    });

    return order === 'desc' ? sorted.reverse() : sorted;

}

// top rated products print krnz h
const getTopRated = (products, count) => {
    return sortProducts(products, 'rating', 'desc').slice(0, count);
};