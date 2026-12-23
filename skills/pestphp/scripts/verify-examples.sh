#!/usr/bin/env bash
set -euo pipefail

usage() {
    cat <<'EOF'
Verify the standalone Pest PHP example in a scratch copy.

Usage:
  verify-examples.sh --vendor /path/to/preinstalled/vendor

Copies examples/ and the supplied preinstalled Composer vendor directory into
a temporary project under TMPDIR (default /tmp), then runs Pest there. The
script never runs Composer, never installs dependencies and never writes to
this package.
EOF
}

vendor=""
while (($#)); do
    case "$1" in
        --vendor)
            if (($# < 2)); then
                echo "--vendor requires a path" >&2
                exit 2
            fi
            vendor="$2"
            shift 2
            ;;
        -h|--help)
            usage
            exit 0
            ;;
        *)
            echo "Unknown argument: $1" >&2
            usage >&2
            exit 2
            ;;
    esac
done

if [[ -z "$vendor" ]]; then
    usage >&2
    exit 2
fi

if ! command -v php >/dev/null 2>&1; then
    echo "php is required for verification" >&2
    exit 2
fi

if [[ ! -d "$vendor" ]]; then
    echo "Vendor directory not found: $vendor" >&2
    exit 2
fi

vendor="$(cd -- "$vendor" && pwd -P)"
if [[ ! -f "$vendor/autoload.php" || ! -x "$vendor/bin/pest" ]]; then
    echo "Vendor directory must contain autoload.php and executable bin/pest: $vendor" >&2
    exit 2
fi

script_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"
skill_dir="$(cd -- "$script_dir/.." && pwd -P)"
examples_dir="$skill_dir/examples"

if [[ ! -d "$examples_dir" || -L "$examples_dir" ]]; then
    echo "Refusing missing or symlinked examples directory: $examples_dir" >&2
    exit 2
fi

if [[ -n "$(find "$examples_dir" -type l -print -quit)" ]]; then
    echo "Refusing symlink inside examples directory" >&2
    exit 2
fi

if [[ -n "$(find "$examples_dir" -type d -name vendor -print -quit)" ]]; then
    echo "Refusing nested vendor directory inside examples" >&2
    exit 2
fi

tmp_root="${TMPDIR:-/tmp}"
mkdir -p -- "$tmp_root"
work="$(mktemp -d "$tmp_root/pestphp-example.XXXXXX")"
cleanup() {
    rm -rf -- "$work"
}
trap cleanup EXIT HUP INT TERM

cp -R -- "$examples_dir" "$work/project"
cp -R -- "$vendor" "$work/project/vendor"
cd -- "$work/project"
./vendor/bin/pest --configuration phpunit.xml --colors=never
