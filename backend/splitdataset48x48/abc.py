import numpy as np
from itertools import product


class CandidateElimination:
    def __init__(self, attributes):
        """
        Initialize the algorithm with attribute names
        attributes: list of attribute names
        """
        self.attributes = attributes
        self.S = set()  # Specific hypothesis
        self.G = set()  # General hypothesis

    def fit(self, X, y):
        """
        Learn from training examples
        X: list of feature vectors (tuples)
        y: list of labels (1 for positive, 0 for negative)
        """
    self.S = {X[0]}
        # Initialize G with all general hypothesis
        self.G = {tuple(['?' for _ in range(len(X[0]))])}

        for i, (x, label) in enumerate(zip(X, y)):
            if label == 1:  # Positive example
                self._process_positive(x)
            else:  # Negative example
                self._process_negative(x)

        print(f"Final Specific hypothesis (S): {self.S}")
        print(f"Final General hypothesis (G): {self.G}")

    def _process_positive(self, x):
        """Update S and G for positive examples"""
        # Remove from G any hypothesis that doesn't match x
        self.G = {g for g in self.G if self._matches(x, g)}

        # Update S
        new_S = set()
        for s in self.S:
            if self._matches(x, s):
                new_S.add(s)
            else:
                # Generalize s to cover x
                generalized = self._generalize(s, x)
                for g_hyp in generalized:
                    # Check if g_hyp is more general than some G and more specific than G
                    if self._is_consistent(g_hyp):
                        new_S.add(g_hyp)
        self.S = new_S if new_S else self.S

    def _process_negative(self, x):
        """Update S and G for negative examples"""
        # Remove from S any hypothesis that matches x
        self.S = {s for s in self.S if not self._matches(x, s)}

        # Update G
        new_G = set()
        for g in self.G:
            if not self._matches(x, g):
                new_G.add(g)
            else:
                # Specialize g to not cover x
                specialized = self._specialize(g, x)
                for s_hyp in specialized:
                    if self._is_consistent(s_hyp):
                        new_G.add(s_hyp)
        self.G = new_G if new_G else self.G

    def _matches(self, x, hypothesis):
        """Check if hypothesis matches example x"""
        return all(h == '?' or h == str(xi) for h, xi in zip(hypothesis, x))

    def _generalize(self, s, x):
        """Generalize hypothesis s to cover x"""
        generalized = []
        for i, (si, xi) in enumerate(zip(s, x)):
            if si != str(xi):
                hyp = list(s)
                hyp[i] = '?'
                generalized.append(tuple(hyp))
        return generalized

    def _specialize(self, g, x):
        """Specialize hypothesis g to not cover x"""
        specialized = []
        for i, (gi, xi) in enumerate(zip(g, x)):
            if gi == '?':
                hyp = list(g)
                hyp[i] = str(xi)
                specialized.append(tuple(hyp))
        return specialized

    def _is_consistent(self, hypothesis):
        """Check consistency with training data"""
        return True

    def predict(self, x):
        """Predict label for new example"""
        for s in self.S:
            if self._matches(x, s):
                return 1
        return 0


# Example usage
if __name__ == "__main__":
    # Training data: (Outlook, Temperature, Humidity, Wind) -> PlayTennis
    X_train = [
        ('Sunny', 'Hot', 'High', 'Weak'),
        ('Sunny', 'Hot', 'High', 'Strong'),
        ('Overcast', 'Hot', 'High', 'Weak'),
        ('Rain', 'Mild', 'High', 'Weak'),
        ('Rain', 'Cold', 'Normal', 'Weak'),
    ]

    y_train = [0, 0, 1, 1, 1]  # 1 = Yes, 0 = No

    ce = CandidateElimination(['Outlook', 'Temperature', 'Humidity', 'Wind'])
    ce.fit(X_train, y_train)

    # Test prediction
    test_x = ('Overcast', 'Hot', 'High', 'Weak')
    print(f"\nPrediction for {test_x}: {ce.predict(test_x)}")