.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1925 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1925 demo
grafico:
	./bin/ara1925 grafico assets/grafico.svg
serve:
	./bin/ara1925 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1925 grafico /tmp/ara1925-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1925-grafico-check.svg
	./bin/ara1925 demo > /dev/null
	./bin/ara1925 explore exemplo/pairing.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
