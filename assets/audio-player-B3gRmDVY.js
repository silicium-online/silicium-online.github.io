// Plays the samples received from the main thread. It always asks for the next
// chunk early enough, so two chunks are in stock.
class AudioPlayer extends AudioWorkletProcessor {

    chunks = [];
    pos = 0;
    pending = 0;
    dropouts = 0;

    constructor() {
        super();
        this.port.onmessage = (e) => {

            // An empty message drops all samples
            if (e.data === null) { this.chunks = []; this.pos = 0; return; }
            this.chunks.push(e.data);
            this.pending--;
        };
    }

    process(inputs, outputs) {

        const [left, right] = outputs[0];
        const chunk = this.chunks[0];

        if (chunk) {

            const size = chunk.length / 2;
            left.set(chunk.subarray(this.pos, this.pos + left.length));
            right.set(chunk.subarray(size + this.pos, size + this.pos + right.length));
            this.pos += left.length;
            if (this.pos >= size) { this.chunks.shift(); this.pos = 0; }

        } else {
            this.dropouts++;
        }

        while (this.chunks.length + this.pending < 3) {
            this.pending++;
            this.port.postMessage(this.dropouts);
        }
        return true;
    }
}

registerProcessor('audio-player', AudioPlayer);
