// i < n ל- i <= n כדי לכלול גם את n בסכום
export function sumTo(n) {
    let s = 0;
    for (let i = 1; i <= n; i++) {
        s += i;
    }
    return s;
}

//  max איתחל ל-0, ולכן לא עבד עם מספרים שליליים
export function maxOrNull(arr) {
    if (arr.length === 0) {
        return null;
    }
    let max = arr[0];
    for (const x of arr) if (x > max) max = x;
    return arr.length ? max : null;
}

// forEach אינו מאפשר להחזיר ערך ולצאת מהלולאה החיצונית
export function findObjectByValue(objArr, value) {
    for (const obj of objArr) {
        for (const key in obj) {
            if (Object.prototype.hasOwnProperty.call(obj, key)) {
                const element = obj[key];
                if (element === value) {
                    return obj;
                }
            }
        }
    };
    return "not found";
}


export function fetchData() { return Promise.resolve({ count: 2 }); }

// הבאג: השרשור של then לא מחזיר את הערך המעודכן
fetchData()
  .then(d => {
    d.count += 1;
    return d;
  })
  .then(d => d.count)
  .then(result => {
    console.log('\n--- Testing fetchData() ---');
    console.log(`Test fetchData(): Expected 3, Got ${result}`);
  });


// הבאג: שימוש ב-this.calcFN בתוך map, שגורם ל-this להיות undefined בתוך calcFN.
export const calc = {
    taxRate: 0.2,
    calcFN: function (salary) {
        return salary * this.taxRate;
    },
    calcSalary(salaryList) {
        console.log(`sal list`, salaryList);
        return salaryList.map(this.calcFN.bind(this));
    }
};