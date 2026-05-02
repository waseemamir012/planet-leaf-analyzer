const os = require('os');

class SmoothedValue {
    constructor(windowSize = 20) {
        this.deque = [];
        this.windowSize = windowSize;
        this.total = 0.0;
        this.count = 0;
    }

    update(value, n = 1) {
        this.deque.push(value);
        if (this.deque.length > this.windowSize) {
            this.deque.shift();
        }
        this.count += n;
        this.total += value * n;
    }

    get median() {
        if (this.deque.length === 0) return 0;
        const sorted = [...this.deque].sort((a, b) => a - b);
        const half = Math.floor(sorted.length / 2);
        if (sorted.length % 2) return sorted[half];
        return (sorted[half - 1] + sorted[half]) / 2.0;
    }

    get avg() {
        if (this.deque.length === 0) return 0;
        return this.deque.reduce((a, b) => a + b, 0) / this.deque.length;
    }

    get globalAvg() {
        return this.total / this.count;
    }

    get max() {
        return Math.max(...this.deque);
    }

    get value() {
        return this.deque[this.deque.length - 1];
    }
}

class MetricLogger {
    constructor(delimiter = "\t") {
        this.meters = {};
        this.delimiter = delimiter;
    }

    update(metrics) {
        for (const [k, v] of Object.entries(metrics)) {
            if (!(k in this.meters)) {
                this.meters[k] = new SmoothedValue();
            }
            this.meters[k].update(v);
        }
    }

    toString() {
        const lossStr = [];
        for (const [name, meter] of Object.entries(this.meters)) {
            lossStr.push(`${name}: ${meter.median.toFixed(4)} (${meter.globalAvg.toFixed(4)})`);
        }
        return lossStr.join(this.delimiter);
    }
}

module.exports = {
    SmoothedValue,
    MetricLogger,
    isMaster: () => true, // Default to true in non-distributed JS
};
