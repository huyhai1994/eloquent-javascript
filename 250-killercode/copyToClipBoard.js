const copyToClipBoard = (text) => {
    navigator.clipboard.writeText(text).then(r => console.log(r));
}

copyToClipBoard("Hello world!")