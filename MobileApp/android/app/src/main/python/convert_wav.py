import wave, array, base64, os

def wav_to_base64(path):
    dir_path = os.path.dirname(os.path.realpath(__file__))
    print(dir_path)

    with wave.open(path, "rb") as w:
        #assume perfect file for now
        if w.getnchannels() != 1 or w.getsampwidth() != 2 or w.getframerate() != 48000:
            error_str = "\n"
            error_str += f"Expected 1 channel, got {w.getnchannels()}\n"
            error_str += f"Expected sample width of 2, got {w.getsampwidth()}\n"
            error_str += f"Expected 48khz, got {w.getframerate()}\n"
            raise ValueError(error_str)

        raw = w.readframes(w.getnframes())

    ints = array.array("h")
    ints.frombytes(raw)
    floats = array.array("f", (i/32768.0 for i in ints)) #convert ints from +/- 2^15 to +/- 1.0
    return base64.b64encode(floats.tobytes()).decode("ascii")