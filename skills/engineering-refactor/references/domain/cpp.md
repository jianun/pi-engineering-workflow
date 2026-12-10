# C++ engineering

Confirm the configured compiler, standard and exception/RTTI policy before selecting language features. C++11 does not support std::make_unique, generic lambdas or std::optional; C++17 does not support std::jthread. Prefer RAII and explicit ownership; use unique ownership unless shared lifetime is required. Non-owning references require documented lifetime. Check initialization, bounds, integer conversion, overflow, iterator invalidation and error paths. Do not impose MISRA or AUTOSAR rules without the project's actual standard and version.

Review example: a delayed lambda capturing a reference to a stack variable is unsafe if it can execute after the scope exits. Establish the actual scheduling and lifetime contract before reporting a defect.
