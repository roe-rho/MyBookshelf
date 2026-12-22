# Third-party software in Java-Lab

The offline compiler in `engine/` consists of files from the TeaVM playground (https://teavm.org/playground.html), used unchanged:

| File | Contents | Licence |
|---|---|---|
| `compiler.wasm` | TeaVM and the OpenJDK compiler `javac`, compiled to WebAssembly | TeaVM: Apache License 2.0. javac: GPL v2 with Classpath Exception |
| `compile-classlib-teavm.bin`, `runtime-classlib-teavm.bin` | TeaVM class library | Apache License 2.0 |
| `teavm-runtime.js` | Loader for TeaVM's WebAssembly output | Apache License 2.0 |

Source code: https://github.com/konsoletyper/teavm, https://github.com/konsoletyper/teavm-javac and https://github.com/openjdk/jdk

Licence texts: https://www.apache.org/licenses/LICENSE-2.0 and https://openjdk.org/legal/gplv2+ce.html

Online runs use the public services Compiler Explorer (https://godbolt.org) and Wandbox (https://wandbox.org).
