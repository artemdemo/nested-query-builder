/* eslint-disable react/prefer-stateless-function */
import React from 'react';
import PropTypes from 'prop-types';
import Button from '../Button/Button';
import Rule from './Rule/Rule';
import NQRule from './NQRule';
import NQGroup from './NQGroup';
import NQObject from './NQObject';
import NQAtom from './NQAtom';
import Atom from './Atom/Atom';
import { updatePredicate, removePredicate } from './services/predicates';

import './NestedQuery.less';

class NestedQuery extends React.PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            query: new NQGroup({}),
        };
    }

    onAddRule = (parent) => {
        let newPredicate = null;
        if (parent instanceof NQObject) {
            newPredicate = new NQObject({
                ...parent,
                // Here I'm assuming that `predicate` property of NQObject is a group.
                // It's true in current implementation, but not necessary true in the general case.
                predicate: new NQGroup({
                    ...parent.predicate,
                    predicates: [
                        ...parent.predicate.predicates,
                        new NQRule({}),
                    ],
                }),
            }, parent.data);
        } else if (parent instanceof NQGroup) {
            newPredicate = new NQGroup({
                ...parent,
                predicates: [
                    ...parent.predicates,
                    new NQRule({}),
                ],
            }, parent.data);
        }

        if (newPredicate) {
            this.setState({
                query: updatePredicate(
                    this.state.query,
                    parent,
                    newPredicate,
                ),
            });
        }
    };

    onAddGroup = (parent) => {
        console.log(parent);
    };

    onDelete = (predicate) => {
        this.setState({
            query: removePredicate(this.state.query, predicate),
        });
    };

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

    renderRuleContent(itemPredicate, level) {
        if (itemPredicate instanceof NQObject) {
            return (
                <div
                    className='predicate-object'
                    key={itemPredicate.$id}
                >
                    {this.renderPredicate(itemPredicate.predicate, itemPredicate, level)}
                </div>
            );
        }
        if (itemPredicate instanceof NQAtom) {
            return (
                <Atom
                    data={itemPredicate}
                    key={itemPredicate.$id}
                />
            );
        }
        return null;
    }

    renderPredicate(itemPredicate, parentPredicate = null, level = 0) {
        const { onRequestRuleData } = this.props;
        const ruleEl = (
            <Rule
                data={itemPredicate}
                parent={parentPredicate}
                onAddRule={this.onAddRule}
                onAddGroup={this.onAddGroup}
                onDelete={this.onDelete}
                onChange={(item) => {
                    this.updateQuery(updatePredicate(this.state.query, itemPredicate, item));
                }}
                onRequestData={(parent) => {
                    return onRequestRuleData(parent);
                }}
                level={level}
                key={itemPredicate.$id}
            >
                {this.renderRuleContent(itemPredicate, level)}
            </Rule>
        );
        if (itemPredicate instanceof NQGroup) {
            return (
                <div
                    className='predicate-group'
                    key={itemPredicate.$id}
                >
                    {itemPredicate.predicates
                        .map(item => this.renderPredicate(
                            item,
                            parentPredicate instanceof NQObject ? parentPredicate : itemPredicate,
                            level + 1,
                        ))}
                </div>
            );
        }
        return ruleEl;
    }

    render() {
        return (
            <div>
                {this.renderPredicate(this.state.query, null, -1)}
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
    onRequestRuleData: PropTypes.func.isRequired,
};

NestedQuery.defaultProps = {
    query: {},
};

export default NestedQuery;
