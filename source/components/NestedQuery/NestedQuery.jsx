/* eslint-disable react/prefer-stateless-function */
import React from 'react';
import PropTypes from 'prop-types';
import _without from 'lodash/without';
import Button from '../Button/Button';
import Rule from './Rule/Rule';
import NQRule from './NQRule';
import NQAtom from './NQAtom';
import NQGroup from './NQGroup';
import NQObject from './NQObject';

const removePredicate = (predicatesList, predicate) => {
    if (predicatesList.includes(predicate)) {
        return _without(predicatesList, predicate);
    }
    return predicatesList.map((item) => {
        if (item.rules) {
            item.rules = removePredicate(item.rules, predicate);
            return item;
        }
        return item;
    });
};

const updatePredicate = (query, oldPredicate, newPredicate) => {
    const Predicate = (() => {
        switch (true) {
            case query instanceof NQAtom:
                return NQAtom;
            case query instanceof NQObject:
                return NQObject;
            case query instanceof NQGroup:
                return NQGroup;
        }
        return null;
    })();
    if (query === oldPredicate) {
        return new Predicate({
            ...oldPredicate,
            ...newPredicate,
        });
    }
    if (query instanceof NQObject || query instanceof NQGroup) {
        return new Predicate({
            ...query,
            rules: query.rules.map((item) => {
                return updatePredicate(item, oldPredicate, newPredicate);
            }),
        });
    }
    return query;
};

class NestedQuery extends React.PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            query: new NQGroup({}),
        };
    }

    addRule = () => {
        this.setState({
            query: new NQGroup({
                ...this.state.query,
                predicates: [
                    ...this.state.query.predicates,
                    new NQRule({}),
                ],
            }),
        });
    };

    updateQuery = (query) => {
        this.setState({
            query: new NQGroup({
                ...query,
            }),
        });
    };

    renderPredicate(itemPredicate, index) {
        if (itemPredicate instanceof NQGroup) {
            return (
                <div
                    className='predicate-group'
                    key={itemPredicate.id}
                >
                    {itemPredicate.predicates
                        .map((item, subIndex) => this.renderPredicate(item, `${index}-${subIndex}`))}
                </div>
            );
        } else if (itemPredicate instanceof NQObject) {
            return (
                <div
                    className='predicate-object'
                    key={itemPredicate.id}
                >
                    {itemPredicate.predicates
                        .map((item, subIndex) => this.renderPredicate(item, `${index}-${subIndex}`))}
                </div>
            );
        }
        return (
            <Rule
                data={itemPredicate}
                key={itemPredicate.id}
            />
        );
    }

    render() {
        return (
            <div>
                {this.renderPredicate(this.state.query, 'root')}
                <Button
                    onClick={this.addRule}
                >
                    Add Rule
                </Button>
            </div>
        );
    }
}

NestedQuery.propTypes = {
    query: PropTypes.shape({}),
};

NestedQuery.defaultProps = {
    query: {},
};

export default NestedQuery;
