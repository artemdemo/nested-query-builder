import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import Select from '../../Select/Select';
import Icon from '../../Icon/Icon';
import RuleButtons from '../RuleButtons/RuleButtons';
import { predicateTypes } from '../constants';
import NQAtom from '../NQAtom';
import NQGroup from '../NQGroup';
import NQObject from '../NQObject';
import NQRule from '../NQRule';

import './Rule.less';

class Rule extends React.PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            loading: true,
            loadingError: false,
            data: [],
        };
    }

    componentDidMount() {
        const { onRequestData, parent } = this.props;
        const result = onRequestData(parent);
        if (result instanceof Promise) {
            result
                .then(data => this.setState({
                    data,
                    loading: false,
                }))
                .catch((err) => {
                    this.setState({
                        loading: false,
                        loadingError: true,
                    });
                    console.error(err);
                });
        } else {
            this.setState({
                data: result,
                loading: false,
            });
        }
    }

    onAddRule = () => {
        const { parentGroup, onAddRule } = this.props;
        onAddRule(parentGroup);
    };

    onAddGroup = () => {
        const { parentGroup, onAddGroup } = this.props;
        onAddGroup(parentGroup);
    };

    onDelete = () => {
        const { data, onDelete } = this.props;
        onDelete(data);
    };

    handleChange = (item) => {
        const { onChange } = this.props;
        if (item.type === predicateTypes.ATOM) {
            onChange(new NQAtom({
                $id: item.$id,
            }, item));
        } else if (item.type === predicateTypes.GROUP) {
            onChange(new NQGroup({
                $id: item.$id,
                // By default I'm adding general `NQRule`.
                // It will be placeholder for the next selection.
                predicates: [new NQRule({})],
            }, item));
        } else if (item.type === predicateTypes.OBJECT) {
            onChange(new NQObject({
                $id: item.$id,
                // `object` could have only one predicate.
                // The easiest solution is to have group placed there by default.
                predicate: new NQGroup({
                    // By default I'm adding general `NQRule`.
                    // It will be placeholder for the next selection.
                    predicates: [new NQRule({})],
                }),
            }, item));
        }
    };

    render() {
        const { level } = this.props;
        const disabled = this.state.loading || this.state.loadingError;
        return (
            <div
                className={classnames({
                    'predicate-rule': true,
                    'border border-danger rounded-lg': this.state.loadingError,
                })}
            >
                <RuleButtons
                    onAddRule={this.onAddRule}
                    onAddGroup={this.onAddGroup}
                    onDelete={this.onDelete}
                    disabled={disabled}
                    level={level}
                >
                    {this.state.loading ? <Icon name='spinner' /> : null}
                    <Select
                        onChange={this.handleChange}
                        placeholder='Select...'
                        disabled={disabled}
                        list={this.state.data.map(item => ({
                            ...item,
                            value: item.baseRi,
                        }))}
                    />
                </RuleButtons>
                {this.props.children}
            </div>
        );
    }
}

Rule.propTypes = {
    data: PropTypes.oneOfType([
        PropTypes.instanceOf(NQRule),
        PropTypes.instanceOf(NQObject),
        PropTypes.instanceOf(NQGroup),
    ]).isRequired,
    // Closest data parent - it could be object or group.
    // I need it in order to fetch predicates list from the server.
    parent: PropTypes.oneOfType([
        PropTypes.instanceOf(NQGroup),
        PropTypes.instanceOf(NQObject),
    ]),
    // Parent group.
    // I need it in order to add siblings in the same group.
    parentGroup: PropTypes.instanceOf(NQGroup),
    level: PropTypes.number,
    onChange: PropTypes.func,
    onAddRule: PropTypes.func.isRequired,
    onAddGroup: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
    onRequestData: PropTypes.func.isRequired,
};

Rule.defaultProps = {
    parent: null,
    parentGroup: null,
    level: 0,
    onChange: null,
};

export default Rule;
