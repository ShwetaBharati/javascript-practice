function fibonacci(n: number): number[] {
    let series: number[] = [0, 1];

    for (let i = 2; i < n; i++) {
        series[i] = series[i - 1] + series[i - 2];
    }

    console.log("fibonacci(10)");
    return series.slice(0, n);
    console.log("fibonacci(10)");
}

console.log(fibonacci(10));